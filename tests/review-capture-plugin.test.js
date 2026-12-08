import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable, Writable } from 'node:stream';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createReviewCaptureMiddleware, createReviewCapturePlugin } from '../scripts/review-capture-plugin.mjs';

async function call(middleware,{url='/__review-capture?name=sample.webm',method='POST',body=Buffer.from([26,69,223,163]),headers={}}={}) {
  const chunks=[];
  const request=Readable.from(body?[body]:[]);
  Object.assign(request,{url,method,headers:{host:'127.0.0.1:4173',origin:'http://127.0.0.1:4173',...headers}});
  const response=new Writable({write(chunk,_encoding,done){chunks.push(Buffer.from(chunk));done();}});
  const responseHeaders={};
  response.statusCode=200;
  response.setHeader=(key,value)=>{responseHeaders[key.toLowerCase()]=value;};
  let next=false;
  await middleware(request,response,()=>{next=true;});
  return {status:response.statusCode,headers:responseHeaders,body:Buffer.concat(chunks),next};
}

test('DEV capture stores exact bytes, preserves paired labels, supports local playback ranges and rejects overwrites',async t=>{
  const directory=await mkdtemp(join(tmpdir(),'harbor-capture-'));
  t.after(()=>rm(directory,{recursive:true,force:true}));
  const middleware=createReviewCaptureMiddleware({directory,label:'before'});
  const bytes=Buffer.from([26,69,223,163,1,2,3,4]);
  const saved=await call(middleware,{body:bytes});
  assert.equal(saved.status,201);
  const result=JSON.parse(saved.body);
  assert.equal(result.name,'before-sample.webm');
  assert.equal(result.bytes,bytes.length);
  assert.deepEqual(await readFile(result.localFile),bytes);
  assert.deepEqual((await call(middleware,{method:'GET',url:result.url,body:null})).body,bytes);
  const range=await call(middleware,{method:'GET',url:result.url,body:null,headers:{range:'bytes=2-4'}});
  assert.equal(range.status,206);
  assert.equal(range.headers['content-range'],'bytes 2-4/8');
  assert.deepEqual(range.body,bytes.subarray(2,5));
  const duplicate=await call(middleware,{body:Buffer.from('replace')});
  assert.equal(duplicate.status,409);
  assert.deepEqual(await readFile(result.localFile),bytes);
  const metadata=await call(middleware,{url:'/__review-capture?name=sample.json',body:Buffer.from('{"frames":30}')});
  assert.equal(metadata.status,201);
  assert.deepEqual((await readdir(directory)).sort(),['before-sample.json','before-sample.webm']);
});

test('capture sink bounds names, origins and streamed size without retaining partial files',async t=>{
  const directory=await mkdtemp(join(tmpdir(),'harbor-capture-'));
  t.after(()=>rm(directory,{recursive:true,force:true}));
  const middleware=createReviewCaptureMiddleware({directory,maxBytes:8});
  for(const name of ['../escape.webm','sub/file.webm','a\\b.webm','.hidden.webm','x.png','x.webm.json/other','C:evil.webm']) {
    assert.equal((await call(middleware,{url:'/__review-capture?name='+encodeURIComponent(name)})).status,400,name);
  }
  assert.equal((await call(middleware,{headers:{origin:'https://unrelated.example'}})).status,403);
  assert.equal((await call(middleware,{headers:{host:'unrelated.example',origin:undefined}})).status,403);
  assert.equal((await call(middleware,{body:Buffer.alloc(9)})).status,413);
  assert.equal((await call(middleware,{headers:{'content-length':'9'}})).status,413);
  assert.equal((await call(middleware,{body:Buffer.alloc(0)})).status,400);
  assert.deepEqual(await readdir(directory),[]);
  assert.equal((await call(middleware,{url:'/src/main.js',method:'GET'})).next,true);
});

test('the local sink is a dev server plugin without a production or preview hook',()=>{
  const plugin=createReviewCapturePlugin({directory:tmpdir()});
  assert.equal(plugin.apply,'serve');
  assert.equal(typeof plugin.configureServer,'function');
  assert.equal(plugin.configurePreviewServer,undefined);
  assert.equal(plugin.generateBundle,undefined);
});
