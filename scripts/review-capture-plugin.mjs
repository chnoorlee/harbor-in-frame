import { createReadStream, constants } from 'node:fs';
import { mkdir, open, copyFile, unlink, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { pipeline } from 'node:stream/promises';

export const REVIEW_CAPTURE_LIMIT = 200 * 1024 * 1024;
const BASENAME = /^[A-Za-z0-9][A-Za-z0-9_-]{0,95}\.(webm|json)$/;
const ENDPOINT = '/__review-capture';

function reply(response,status,value) {
  response.statusCode=status;
  response.setHeader('Content-Type','application/json; charset=utf-8');
  response.setHeader('Cache-Control','no-store');
  response.setHeader('X-Content-Type-Options','nosniff');
  response.end(JSON.stringify(value));
}

/** Local DEV recorder sink. Only explicit WebM/JSON basenames are accepted. */
export function createReviewCaptureMiddleware({directory,label='after',maxBytes=REVIEW_CAPTURE_LIMIT}) {
  const root=resolve(directory);
  if(!/^[a-z0-9_-]{1,16}$/.test(label)) throw new Error('Invalid capture label');
  const cap=Math.min(REVIEW_CAPTURE_LIMIT,Math.max(1,Number(maxBytes)||REVIEW_CAPTURE_LIMIT));
  return async (request,response,next) => {
    let url;
    try { url=new URL(request.url,'http://localhost'); } catch { return next(); }
    if(url.pathname!==ENDPOINT && !url.pathname.startsWith(ENDPOINT+'/files/')) return next();
    let host;
    try { host=new URL('http://'+request.headers.host); } catch { return reply(response,403,{error:'Local capture only'}); }
    if(!['localhost','127.0.0.1','[::1]'].includes(host.hostname)) return reply(response,403,{error:'Local capture only'});
    if(request.headers.origin && request.headers.origin!==host.origin) return reply(response,403,{error:'Same-origin capture only'});
    if(request.method==='POST' && url.pathname===ENDPOINT) {
      const requested=url.searchParams.get('name')??'';
      if(!BASENAME.test(requested)) return reply(response,400,{error:'Use a plain .webm or .json basename'});
      const name=label+'-'+requested;
      if(!BASENAME.test(name)) return reply(response,400,{error:'Capture name is too long'});
      const limit=name.endsWith('.json')?Math.min(cap,64*1024*1024):cap;
      const declared=Number(request.headers['content-length']);
      if(Number.isFinite(declared)&&declared>limit) return reply(response,413,{error:'Capture exceeds size limit'});
      const finalPath=join(root,name);
      const partialPath=join(root,'.'+randomUUID()+'.partial');
      let handle, bytes=0;
      try {
        await mkdir(root,{recursive:true});
        handle=await open(partialPath,'wx');
        for await(const chunk of request) {
          const buffer=Buffer.isBuffer(chunk)?chunk:Buffer.from(chunk);
          bytes+=buffer.length;
          if(bytes>limit) { const error=new Error('Capture exceeds size limit'); error.status=413; throw error; }
          await handle.writeFile(buffer);
        }
        if(!bytes) { const error=new Error('Empty capture'); error.status=400; throw error; }
        await handle.close(); handle=null;
        await copyFile(partialPath,finalPath,constants.COPYFILE_EXCL);
        reply(response,201,{ok:true,name,bytes,url:ENDPOINT+'/files/'+encodeURIComponent(name),localFile:finalPath});
      } catch(error) {
        if(!response.headersSent) reply(response,error.status??(error.code==='EEXIST'?409:500),
          {error:error.status?error.message:error.code==='EEXIST'?'Capture name already exists':'Could not save local capture'});
      } finally {
        await handle?.close().catch(()=>{});
        await unlink(partialPath).catch(()=>{});
      }
      return;
    }
    if(['GET','HEAD'].includes(request.method) && url.pathname.startsWith(ENDPOINT+'/files/')) {
      let name;
      try { name=decodeURIComponent(url.pathname.slice((ENDPOINT+'/files/').length)); } catch { return reply(response,400,{error:'Invalid capture name'}); }
      if(!BASENAME.test(name)) return reply(response,400,{error:'Invalid capture name'});
      const file=join(root,name);
      try {
        const info=await stat(file);
        if(!info.isFile()) return reply(response,404,{error:'Capture not found'});
        let start=0,end=info.size-1;
        if(request.headers.range) {
          const match=/^bytes=(\d+)-(\d*)$/.exec(request.headers.range);
          if(!match) return reply(response,416,{error:'Unsupported byte range'});
          start=Number(match[1]); end=match[2]?Math.min(Number(match[2]),end):end;
          if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>end||start>=info.size) return reply(response,416,{error:'Invalid byte range'});
          response.statusCode=206;
          response.setHeader('Content-Range',`bytes ${start}-${end}/${info.size}`);
        } else response.statusCode=200;
        response.setHeader('Content-Type',name.endsWith('.webm')?'video/webm':'application/json; charset=utf-8');
        response.setHeader('Content-Length',end-start+1);
        response.setHeader('Accept-Ranges','bytes');
        response.setHeader('Cache-Control','no-store');
        response.setHeader('X-Content-Type-Options','nosniff');
        if(request.method==='HEAD') { response.end(); return; }
        await pipeline(createReadStream(file,{start,end}),response);
      } catch(error) {
        if(!response.headersSent) reply(response,error.code==='ENOENT'?404:500,{error:'Capture not found'});
      }
      return;
    }
    reply(response,405,{error:'Use POST to save or GET to read a capture'});
  };
}

export function createReviewCapturePlugin(options) {
  return {name:'local-review-capture',apply:'serve',configureServer(server) {
    server.middlewares.use(createReviewCaptureMiddleware(options));
  }};
}
