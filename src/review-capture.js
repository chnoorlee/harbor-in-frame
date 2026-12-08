// DEV-only observable capture controls; never loaded by the production entry.
export function installReviewCapture({ panel, canvas, setReview, getState }) {
  const row = document.createElement('div');
  const status = document.createElement('p');
  const output = document.createElement('pre');
  const files = document.createElement('div');
  files.id = 'capture-files';
  output.id = 'capture-metadata';
  output.style.cssText = 'white-space:pre-wrap;max-height:220px;overflow:auto';
  let options = { shot:'game', ink:true, debug:false, rate:1, crowd:6 };
  let previous = 0, recording = null, saving = false, frames = [], recordStart = 0, initial = null, lastFrame = null;
  const apply = next => { options = {...options,...next}; setReview?.(options); };
  const button = (label, action) => {
    const b = document.createElement('button'); b.type='button'; b.textContent=label;
    b.style.cssText='margin:3px;padding:7px;min-height:36px'; b.addEventListener('click',action); row.append(b); return b;
  };
  for (const [shot,label] of [['game','遊戲鏡頭'],['front','固定正面'],['side','固定側面'],['back','固定背面'],['feet','腳部近景']]) button(label,()=>apply({shot}));
  button('切換最終描線',()=>apply({ink:!options.ink}));
  button('切換腳鎖調試',()=>apply({debug:!options.debug}));
  button('切換四分之一速度',()=>apply({rate:options.rate===1?.25:1}));
  button('切換街區行人',()=>apply({crowd:options.crowd?0:6}));
  async function save(blob,name) {
    const response=await fetch('/__review-capture?name='+encodeURIComponent(name),{method:'POST',body:blob});
    const result=await response.json();
    if(!response.ok) throw new Error(result.error??'保存失敗');
    const link=document.createElement('a'), path=document.createElement('small'), line=document.createElement('div');
    link.href=result.url; link.target='_blank'; link.rel='noopener'; link.textContent=result.name;
    path.textContent=' · '+result.bytes+' bytes · '+result.localFile;
    line.append(link,path); files.append(line);
    return result;
  }
  function report() {
    const ordered=frames.map(f=>f.interval).sort((a,b)=>a-b);
    const percentile=p=>ordered.length?ordered[Math.min(ordered.length-1,Math.floor(ordered.length*p))]:null;
    const report={capturedAt:new Date().toISOString(),elapsedSeconds:(performance.now()-recordStart)/1000,
      frames:frames.length,intervalMs:{p50:percentile(.5),p95:percentile(.95),p99:percentile(.99),over50:ordered.filter(x=>x>50).length},
      options,actualCrowdCount:lastFrame?.crowd?.count??0,initial,final:{state:getState(),frame:lastFrame},samples:frames};
    output.textContent=JSON.stringify({...report,samples:'Full frame samples are stored in the paired JSON file.'},null,2); return report;
  }
  button('錄製60秒實際畫面',()=>{
    if(recording||saving)return;
    if(!canvas.captureStream||!window.MediaRecorder){status.textContent='此瀏覽器不支援畫布錄影。';return;}
    frames=[];previous=0;recordStart=performance.now();initial={state:getState(),frame:lastFrame};
    const stream=canvas.captureStream(30),chunks=[];
    const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    const recorder=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:5000000}:undefined);
    recording=recorder; recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
    recorder.onstop=async()=>{
      const measurement=report(), name='harbor-review-'+Date.now();
      stream.getTracks().forEach(t=>t.stop()); recording=null; saving=true;
      status.textContent='正在保存實際錄影和測量 JSON 到本地驗收目錄…';
      try {
        await save(new Blob(chunks,{type:recorder.mimeType}),name+'.webm');
        await save(new Blob([JSON.stringify(measurement)],{type:'application/json'}),name+'.json');
        status.textContent='實際錄影和測量 JSON 已保存；下方連結可播放或檢查。';
      } catch(error) { status.textContent='本地保存失敗：'+error.message; }
      finally { saving=false; }
    };
    recorder.start(1000);status.textContent='正在錄影（畫布，不含 HTML 面板）…';
    setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},60000);
  });
  button('停止並保存錄影',()=>{if(recording?.state==='recording')recording.stop();});
  button('保存測量 JSON',async()=>{
    if(!output.textContent||saving)return;
    try { await save(new Blob([output.textContent],{type:'application/json'}),'harbor-measurement-'+Date.now()+'.json'); status.textContent='測量 JSON 已保存。'; }
    catch(error) { status.textContent='本地保存失敗：'+error.message; }
  });
  button('記錄目前調試狀態',()=>{output.textContent=JSON.stringify({options,state:getState(),frame:lastFrame},null,2);});
  panel.append(row,status,files,output);
  return {update(frame){lastFrame=frame;const now=performance.now();if(recording&&previous){frames.push({at:(now-recordStart)/1000,interval:now-previous,position:frame.position,phase:frame.animation?.phase??frame.performance?.phase,crowd:frame.crowd?{count:frame.crowd.count,queueLength:frame.crowd.queueLength,searchCount:frame.crowd.searchCount,pathSearchMilliseconds:frame.crowd.pathSearchMilliseconds,people:frame.crowd.people.map(({id,state,normal,speed,travelled,waitReason})=>({id,state,normal,speed,travelled,waitReason}))}:null,crowdCount:frame.crowd?.count??0,footSupport:frame.footSupport??frame.feet,performance:frame.performance,render:frame.render,animation:frame.animation});status.textContent=`錄影中 ${Math.floor((now-recordStart)/1000)} / 60 秒 · ${frames.length} 幀`;}previous=now;}};
}
