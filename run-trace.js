const TRACE_LABELS={
 episode:'Episode',agent:'Agent note',answer:'Final answer',action:'Robot action',look:'Observation',check:'Checkpoint'
};
const TRACE_FILTERS=[['all','All'],['agent','Agent'],['action','Actions'],['look','Observations'],['check','Checks']];
const traceLoads=new Map();
let currentTrace=null;

function loadRunTrace(meta,id){
 if(!meta)return Promise.resolve([]);
 if(!traceLoads.has(id)){
  const ready=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src=meta.src;
   script.onload=()=>resolve(window.LAB_RUN_TRACES?.[id]||[]);
   script.onerror=()=>resolve(null);
   document.head.append(script);
  });
  traceLoads.set(id,ready);
 }
 return traceLoads.get(id);
}
function traceClock(seconds,decimal=false){
 if(!Number.isFinite(seconds))return '—';
 const units=decimal?Math.round(seconds*10):Math.floor(seconds)*10;
 const n=Math.floor(units/10);
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+(decimal?'.'+units%10:'');
}
function traceText(text){
 return clean(text).replace(/`([^`\n]+)`/g,'<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
}
function traceKind(event){
 return event.kind==='answer'?'agent':event.kind==='episode'?'action':event.kind;
}
function matchesTraceView(trace,event){
 return event&&(trace.episode==='all'||Number(trace.episode)===event.episode)
  &&(trace.filter==='all'||traceKind(event)===trace.filter);
}
function traceOutcome(event){
 return event.kind==='check'?(event.passed?' pass':' fail'):'';
}
function traceTitle(event){
 if(event.kind==='look'){
  const count=event.images.length;
  if(event.episode===null || (event.archived && event.label!=='Image opened'))return count===1?'1 archived image':count+' archived images';
  if(event.label==='Image opened')return count===1?'Image opened':count+' images opened';
  return count?count+(count===1?' image returned':' images returned'):'Camera capture';
 }
 if(event.kind==='check')return event.passed?'Passed':'Not passed';
 if(event.kind==='agent')return /^(?:next\b|i(?:'ll|’ll| will| am going to)\b)/i.test(event.text)?'Agent plan':'Agent update';
 return event.label||TRACE_LABELS[event.kind];
}
function mountRunTrace(run,hasVideo){
 const host=$('runTrace');
 if(currentTrace?.id===run.id&&currentTrace.ready){
  showTraceControls();
  return;
 }
 const meta=window.LAB_RUN_TRACE?.[run.id];
 const trace={id:run.id,run,meta,filter:'all',episode:'all',index:-1,view:0,follow:hasVideo,events:[],ready:false};
 currentTrace=trace;
 $('runTimeline').hidden=true;
 $('runEvidence').hidden=true;
 host.innerHTML='<div class="atlas-check-head"><h3>Key milestones</h3></div><p class="atlas-milestone-hint">Loading execution log…</p>';
 loadRunTrace(meta,run.id).then(data=>{
  if(currentTrace!==trace)return;
  const recorded=meta?.recordedEpisode;
  const duration=run.videoDuration;
  const events=(data||[]).map(event=>({
   ...event,
   videoSeconds:hasVideo&&recorded===event.episode&&duration>0&&Number.isFinite(event.time)&&event.time<=duration+.05
    ? Math.max(0,Math.min(event.time,duration-.021)):null
  }));
  for(const check of run.checks){
   if(check.status==='blocked')continue;
   events.push({kind:'check',episode:meta?.scoredEpisode??recorded??0,time:check.timeSeconds,wall:Infinity,
                videoSeconds:hasVideo?check.videoSeconds:null,passed:check.passed,text:check.label||check.name||'Check'});
  }
  events.sort((a,b)=>(a.episode??Infinity)-(b.episode??Infinity)||(a.time??Infinity)-(b.time??Infinity)||a.wall-b.wall);
  trace.events=events;
  trace.videoEvents=events.map((event,index)=>[event.videoSeconds,index]).filter(([time])=>Number.isFinite(time)).sort((a,b)=>a[0]-b[0]);
  trace.loadError=data===null;
  trace.ready=true;
  trace.index=events.length?0:-1;
  showTraceControls();
 });
}
function showTraceControls(){
 const t=currentTrace;
 const episodes=[...new Set(t.events.map(e=>e.episode).filter(Number.isInteger))];
 const missing=t.run.checks.filter(c=>c.status==='blocked');
 const source=({physics_replay:'Replay regrade',archived_evidence:'Evidence regrade'})[t.run.scoreSource]||'';
 $('runTrace').innerHTML=`<div class="atlas-check-head"><h3>Key milestones</h3><span>${source}</span></div>
 <div class="atlas-trace-options">
 <label><span>Episode</span><select id="runTraceEpisode"><option value="all">All episodes</option>${episodes.map(n=>`<option value="${n}">Episode ${n+1}${n===t.meta?.recordedEpisode?' · recording':''}</option>`).join('')}</select></label>
 ${t.run.videoUrl?`<button class="atlas-trace-chip" id="runTraceFollow" type="button" aria-pressed="${t.follow}">Follow video</button>`:''}
 </div>
 <div class="atlas-trace-filters" role="group" aria-label="Filter execution log">${TRACE_FILTERS.map(([key,label])=>`<button type="button" class="atlas-trace-chip" data-trace-filter="${key}" aria-pressed="${key===t.filter}">${label}</button>`).join('')}</div>
 <div class="atlas-trace-feed" id="runTraceFeed" role="region" aria-label="Scrollable execution log" tabindex="0"></div>
 <p class="atlas-trace-count" id="runTraceCount"></p>
 ${missing.length?`<details class="atlas-unreached"><summary>${missing.length} checkpoints not reached</summary><ul>${missing.map(c=>`<li>${clean(c.label||c.name||'Check')}</li>`).join('')}</ul></details>`:''}`;
 $('runTraceEpisode').value=t.episode;
 drawTraceLog();
 drawTraceStrip();
 drawTraceEvidence();
}
function drawTraceLog(){
 const t=currentTrace;
 const events=t.events.map((e,i)=>[e,i]).filter(([e])=>matchesTraceView(t,e));
 $('runTrace').querySelectorAll('[data-trace-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.traceFilter===t.filter)));
 const entries=events.map(([e,i])=>{
  const content=e.episode===null?'Capture time unavailable':e.kind==='look'?(e.cameras||[]).join(' · '):e.text;
  const thumbnail=e.images?.[0];
  const wallTime=Number.isFinite(e.wall)?` title="Elapsed run time ${traceClock(e.wall)}"`:'';
  return `<li><button type="button" class="atlas-trace-event" data-trace-event="${i}" aria-pressed="${i===t.index}">
  <span class="atlas-trace-time"${wallTime}>${traceClock(e.time,true)}${e.episode===null?'':`<small>EP ${e.episode+1}</small>`}</span>
  <span class="atlas-trace-event-text${traceOutcome(e)}"><span class="atlas-trace-tag is-${traceKind(e)}">${TRACE_LABELS[e.kind]}</span>
  <strong>${clean(traceTitle(e))}</strong>${content?`<span class="atlas-trace-description">${traceText(content)}</span>`:''}
  ${thumbnail?`<img class="atlas-trace-thumb" src="${clean(t.meta.base+thumbnail[0])}" loading="lazy" width="${thumbnail[1]}" height="${thumbnail[2]}" alt="">`:''}</span></button></li>`;
 }).join('');
 const feed=$('runTraceFeed');
 feed.innerHTML=entries?`<ol>${entries}</ol>`:`<p>${t.loadError?'Execution log unavailable.':'No events match this filter.'}</p>`;
 feed.scrollTop=0;
 $('runTraceCount').textContent=events.length+' of '+t.events.length+' events · Simulation time';
}
function applyTraceFilter(){
 const t=currentTrace;
 drawTraceLog();
 if(matchesTraceView(t,t.events[t.index]))return;
 const time=$('runVideo').currentTime;
 const nearby=t.videoEvents.findLast(([at,i])=>at<=time+.04&&matchesTraceView(t,t.events[i]));
 selectTraceEvent(nearby?.[1]??t.events.findIndex(e=>matchesTraceView(t,e)),true);
}
function drawTraceStrip(){
 const t=currentTrace;
 const strip=$('runTimeline');
 strip.hidden=!t.videoEvents.length||$('runVideo').hidden;
 if(strip.hidden)return;
 const duration=t.run.videoDuration;
 const lanes=[['agent','Agent'],['action','Robot'],['look','Views'],['check','Checks']];
 const markers=lanes.map(([kind,label])=>{
  const positions=new Map();
  for(const [time,i] of t.videoEvents){
   const event=t.events[i];
   if(traceKind(event)!==kind)continue;
   const pct=Math.min(100,100*time/duration);
   const key=Math.round(pct*2);
   if(!positions.has(key)||event.kind==='check')positions.set(key,[pct,event,i]);
  }
  return `<div class="atlas-trace-lane"><span>${label}</span><div class="atlas-trace-lane-track">${[...positions.values()].map(([pct,event,i])=>
   `<button type="button" tabindex="-1" data-trace-marker="${i}" class="is-${kind}${traceOutcome(event)}" style="left:${pct}%" title="${TRACE_LABELS[event.kind]} · ${traceClock(event.time,true)}" aria-label="${TRACE_LABELS[event.kind]} at ${traceClock(event.time,true)}"></button>`
  ).join('')}</div></div>`;
 }).join('');
 strip.innerHTML=`<div class="atlas-timeline-heading"><strong>Recording timeline</strong><span><b id="runTimelineTime">0:00</b> / ${traceClock(duration)}</span></div>
 <div class="atlas-trace-lanes">${markers}<input id="runTraceScrubber" type="range" min="0" max="${duration}" step="0.01" value="0" aria-label="Seek in execution recording"></div>`;
 strip.style.removeProperty('--run-progress');
 syncTracePlayhead();
}
function drawTraceEvidence(){
 const t=currentTrace;
 const area=$('runEvidence');
 const event=t.events[t.index];
 area.hidden=!event;
 if(!event)return;
 const hasImage=e=>e.kind==='look'&&e.episode===event.episode&&e.images.length>0;
 const earlier=t.events.slice(0,t.index+1).findLast(hasImage);
 const observation=event.kind==='look'?event:earlier||t.events.find(hasImage);
 const photo=observation?.images[t.view];
 const message=['agent','answer','action','check'].includes(event.kind)?event.text:'';
 const note=event.kind==='action'?t.events.slice(0,t.index).findLast(e=>e.kind==='agent'&&e.episode===event.episode):null;
 const captureTime=observation?.episode===null?'Capture time unavailable':
  (observation?.label==='Image opened'?'Opened at ':'')+traceClock(observation?.time,true);
 const photoLabel=photo?.[3];
 area.innerHTML=`<div class="atlas-evidence-head"><h3>Agent evidence</h3><span>${event.episode===null?'Archived images':`Episode ${event.episode+1}${Number.isFinite(event.time)?' · '+traceClock(event.time,true)+' sim':''}${Number.isFinite(event.wall)?' · '+traceClock(event.wall)+' elapsed':''}`}</span></div>
 ${message?`<div class="atlas-trace-selected${traceOutcome(event)}"><strong>${clean(traceTitle(event))}</strong><div class="atlas-evidence-answer">${traceText(message)}</div></div>`:''}
 ${photo?`<div class="atlas-evidence-label"><strong>${observation.archived?'Archived observation':'What the agent saw'}</strong><span>${observation===event?'':earlier?'Latest view · ':'First view · '}${photoLabel?clean(photoLabel)+' · ':''}${captureTime}</span></div>
 <div class="atlas-evidence-image"><img src="${clean(t.meta.base+photo[0])}" width="${photo[1]}" height="${photo[2]}" alt="${clean(photoLabel?'Agent view from '+photoLabel:'View '+(t.view+1)+' returned to the agent')}"></div>
 ${observation.images.length>1?`<div class="atlas-evidence-pager"><button class="atlas-trace-chip" type="button" data-trace-image="-1"${t.view===0?' disabled':''}>Previous view</button><span>${t.view+1} / ${observation.images.length}</span><button class="atlas-trace-chip" type="button" data-trace-image="1"${t.view+1===observation.images.length?' disabled':''}>Next view</button></div>`:''}`
 :`<p class="atlas-milestone-hint">${event.kind==='look'?'No image archived for this capture.':'No camera image archived for this episode.'}</p>`}
 ${note?`<div class="atlas-trace-selected atlas-trace-context"><strong>Latest agent note</strong><div class="atlas-evidence-answer">${traceText(note.text)}</div></div>`:''}`;
}
function selectTraceEvent(index,scroll=false){
 const t=currentTrace;
 if(t.index!==index){
  const previous=$('runTraceFeed').querySelector('[aria-pressed="true"]');
  previous?.setAttribute('aria-pressed','false');
  t.index=index;
  t.view=0;
  drawTraceEvidence();
 }
 const button=$('runTraceFeed').querySelector(`[data-trace-event="${index}"]`);
 button?.setAttribute('aria-pressed','true');
 if(scroll&&t.follow&&button){
  const feed=$('runTraceFeed'),rect=feed.getBoundingClientRect(),item=button.getBoundingClientRect();
  if(item.top<rect.top||item.bottom>rect.bottom)feed.scrollTop+=item.top-rect.top-12;
 }
}
function syncTracePlayhead(event){
 const video=$('runVideo');
 const slider=$('runTraceScrubber');
 if(!slider||$('runTimeline').hidden||!(video.duration>0))return;
 const time=video.currentTime;
 slider.value=String(time);
 $('runTimelineTime').textContent=traceClock(time);
 $('runTimeline').style.setProperty('--run-progress',Math.min(100,time/video.duration*100)+'%');
 if(!currentTrace.follow||(time===0&&video.paused&&event?.type!=='seeked'))return;
 const t=currentTrace;
 const selected=t.events[t.index];
 if(!Number.isFinite(selected?.videoSeconds)||Math.abs(time-selected.videoSeconds)>=.045){
  const item=t.videoEvents.findLast(([eventTime,i])=>eventTime<=time+.04&&matchesTraceView(t,t.events[i]));
  if(item)selectTraceEvent(item[1],true);
 }
}
function jumpToTraceEvent(index){
 const video=$('runVideo');
 const time=currentTrace.events[index].videoSeconds;
 selectTraceEvent(index,true);
 if(Number.isFinite(time)&&!video.hidden)video.currentTime=video.duration>0?Math.min(time,video.duration):time;
 else video.pause();
}
function bindRunTrace(){
 $('runDetails').addEventListener('click',e=>{
  const t=currentTrace;
  if(!t?.ready)return;
  const filter=e.target.closest('[data-trace-filter]');
  if(filter){t.filter=filter.dataset.traceFilter;applyTraceFilter();return;}
  if(e.target.closest('#runTraceFollow')){
   t.follow=!t.follow;
   $('runTraceFollow').setAttribute('aria-pressed',String(t.follow));
   if(t.follow){syncTracePlayhead();selectTraceEvent(t.index,true);}
   return;
  }
  const selected=e.target.closest('[data-trace-event]');
  if(selected)jumpToTraceEvent(Number(selected.dataset.traceEvent));
 });
 $('runDetails').addEventListener('change',e=>{
  if(e.target.id!=='runTraceEpisode')return;
  currentTrace.episode=e.target.value;
  applyTraceFilter();
 });
 const stopFollowing=e=>{
  if(!currentTrace?.follow||!e.target.closest('#runTraceFeed'))return;
  if(e.type==='keydown'&&!['PageUp','PageDown','Home','End','ArrowUp','ArrowDown'].includes(e.key))return;
  if(e.type==='pointerdown'&&e.target.id!=='runTraceFeed')return;
  currentTrace.follow=false;
  $('runTraceFollow').setAttribute('aria-pressed','false');
 };
 for(const type of ['wheel','touchmove','keydown','pointerdown']){
  $('runDetails').addEventListener(type,stopFollowing,{passive:true});
 }
 $('runEvidence').addEventListener('click',e=>{
  const button=e.target.closest('[data-trace-image]');
  if(!button)return;
  $('runVideo').pause();
  currentTrace.view+=Number(button.dataset.traceImage);
  drawTraceEvidence();
  $('runEvidence').querySelector(`[data-trace-image="${button.dataset.traceImage}"]:not(:disabled),.atlas-evidence-pager button:not(:disabled)`)?.focus({preventScroll:true});
 });
 $('runTimeline').addEventListener('input',e=>{
  if(e.target.id!=='runTraceScrubber')return;
  const video=$('runVideo');
  if(!video.hidden)video.currentTime=Number(e.target.value);
 });
 $('runTimeline').addEventListener('click',e=>{
  const marker=e.target.closest('[data-trace-marker]');
  if(!marker)return;
  const index=Number(marker.dataset.traceMarker);
  const t=currentTrace;
  const selected=t.events[index];
  if(!matchesTraceView(t,selected)){
   if(t.episode!=='all')t.episode=String(selected.episode);
   $('runTraceEpisode').value=t.episode;
   t.filter='all';
   drawTraceLog();
  }
  jumpToTraceEvent(index);
 });
 for(const type of ['loadedmetadata','timeupdate','seeked']){
  $('runVideo').addEventListener(type,syncTracePlayhead);
 }
}
