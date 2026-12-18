import React,{useLayoutEffect,useRef,useState} from 'react';
import {animate} from 'motion';
// Section 22: one gesture/controller for any scrollable list.
export const PULL_LIMIT=64, PULL_THRESHOLD=54.4, PULL_SCALE_AT=42, PULL_HOLD=48;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function pullDistance(delta){return PULL_LIMIT*(1-Math.exp(-Math.max(0,delta)/48));}
function attachPullRefresh(list,host,{refresh,onOffset=()=>{},successMessage='Список обновлён',onState,onStatus,onError,onBusy}){
 const access=host.querySelector('.pull-refresh-access'),retry=host.querySelector('.pull-refresh-error button');
  const lifecycle=new AbortController(),signal=lifecycle.signal,reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let state='idle',offset=0,gesture=null,raf=null,clickGuard=0,request=null;
  const listen=(el,name,fn,opts={})=>el.addEventListener(name,fn,{...opts,signal});
  function setState(next){state=next;onState(next);}
  function paint(value){
    offset=clamp(value,0,PULL_LIMIT);
    host.style.setProperty('--pull-offset',offset+'px');
    host.style.setProperty('--pull-center',offset/2+'px');
    host.style.setProperty('--pull-scale',clamp(offset/PULL_SCALE_AT,0,1));
    host.style.setProperty('--pull-opacity',clamp(offset/28,0,1));
    onOffset(offset);
  }
  function stopAnimation(){raf?.stop?.();raf=null;}
  function animateTo(target,{returning=false,done=()=>{}}={}){
    stopAnimation();
    if(reduced.matches){paint(target);done();return;}
    raf=animate(offset,target,{duration:returning?.38:.18,ease:returning?t=>(1-(1+8*t)*Math.exp(-8*t))/(1-9*Math.exp(-8)):t=>1-Math.pow(1-t,3),onUpdate:paint,onComplete:()=>{raf=null;paint(target);done()}});
  }
  function settle(){animateTo(0,{returning:true,done:()=>{setState('idle');onBusy(false);}});}
  function cancelPull(){setState('pulling');settle();}
  function delay(ms,abortSignal){return new Promise((resolve,reject)=>{
    if(abortSignal.aborted){reject(new DOMException('Aborted','AbortError'));return;}
    const abort=()=>{clearTimeout(timer);reject(new DOMException('Aborted','AbortError'));};
    const timer=setTimeout(()=>{abortSignal.removeEventListener('abort',abort);resolve();},ms);
    abortSignal.addEventListener('abort',abort,{once:true});
  });}
  async function runRefresh(){
    if(signal.aborted||request||state==='success')return;
    gesture=null;onError(false);setState('loading');onBusy(true);onStatus('Обновление списка');
    request=new AbortController();const current=request;
    animateTo(PULL_HOLD);
    try{
      const results=await Promise.allSettled([Promise.resolve().then(()=>refresh({signal:current.signal})),delay(400,current.signal)]);
      if(signal.aborted||current.signal.aborted)return;
      if(results[0].status==='rejected')throw results[0].reason;
      setState('success');onStatus(successMessage);
      await delay(320,current.signal);
      if(signal.aborted||current.signal.aborted)return;
      // Preserve the checkmark during the shared spring return.
      settle();
    }catch(err){
      if(signal.aborted||current.signal.aborted)return;
      setState('pulling');onError(true);onStatus('Не удалось обновить список. Повторите попытку.');settle();
    }finally{
      if(request===current)request=null;
      
    }
  }
  function begin(x,y,id,kind){
    clickGuard=0;
    if(request||state==='success'||state==='loading'||list.scrollTop>1||gesture)return;
    const initial=offset;stopAnimation();
    gesture={x,y,id,kind,initial,active:false,rejected:false};
  }
  function move(x,y,id,event){
    const g=gesture;if(!g||g.id!==id||g.rejected)return;
    const dx=x-g.x,dy=y-g.y;
    if(!g.active){
      if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
      if(dy<=0||Math.abs(dx)>=Math.abs(dy)||list.scrollTop>1||!event.cancelable){
        g.rejected=true;if(offset>0)cancelPull();return;
      }
      g.active=true;
    }
    if(!event.cancelable){gesture=null;cancelPull();return;}
    event.preventDefault();
    const base=-48*Math.log(Math.max(.001,1-g.initial/PULL_LIMIT));
    const value=pullDistance(base+dy);
    setState(value>=PULL_THRESHOLD?'armed':'pulling');paint(value);
  }
  function end(id,cancelled=false){
    const g=gesture;if(!g||g.id!==id)return;gesture=null;
    if(g.active){clickGuard=performance.now()+500;if(!cancelled&&offset>=PULL_THRESHOLD){void runRefresh();return;}}
    if(offset>0&&!request)cancelPull();
  }
  listen(list,'touchstart',e=>{
    if(e.touches.length!==1){if(gesture?.kind==='touch')end(gesture.id,true);return;}
    const t=e.changedTouches[0];begin(t.clientX,t.clientY,t.identifier,'touch');
  },{passive:true});
  listen(list,'touchmove',e=>{
    if(gesture?.kind!=='touch')return;
    if(e.touches.length!==1){end(gesture.id,true);return;}
    const t=[...e.changedTouches].find(v=>v.identifier===gesture.id);if(t)move(t.clientX,t.clientY,t.identifier,e);
  },{passive:false});
  for(const name of ['touchend','touchcancel'])listen(list,name,e=>{
    if(gesture?.kind!=='touch')return;
    const t=[...e.changedTouches].find(v=>v.identifier===gesture.id);if(t)end(t.identifier,name==='touchcancel');
  },{passive:true});
  // Mouse drag is an alternative; normal wheel scrolling is untouched.
  listen(list,'pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&e.isPrimary)begin(e.clientX,e.clientY,e.pointerId,'mouse');});
  listen(window,'pointermove',e=>{if(gesture?.kind==='mouse')move(e.clientX,e.clientY,e.pointerId,e);});
  listen(window,'pointerup',e=>{if(gesture?.kind==='mouse')end(e.pointerId);});
  listen(window,'pointercancel',e=>{if(gesture?.kind==='mouse')end(e.pointerId,true);});
  listen(window,'blur',()=>{if(gesture)end(gesture.id,true);});
  listen(list,'click',e=>{if(performance.now()<clickGuard){e.preventDefault();e.stopImmediatePropagation();clickGuard=0;}},{capture:true});
  listen(access,'click',()=>{if(!request&&state!=='success'){list.scrollTop=0;void runRefresh();}});
  listen(retry,'click',()=>{list.scrollTop=0;void runRefresh();});
  return {refresh:()=>{list.scrollTop=0;return runRefresh();},destroy(){
    lifecycle.abort();request?.abort();stopAnimation();list.removeAttribute('aria-busy');onOffset(0);
  }};
}

export function PullRefresh({children,refresh,successMessage}){
 const host=useRef(null),list=useRef(null),latest=useRef(refresh);
 latest.current=refresh;
 const [state,setState]=useState('idle'),[status,setStatus]=useState(''),[error,setError]=useState(false),[busy,setBusy]=useState(false);
 useLayoutEffect(()=>{const controller=attachPullRefresh(list.current,host.current,{refresh:args=>latest.current(args),successMessage,onState:setState,onStatus:setStatus,onError:setError,onBusy:setBusy});return()=>controller.destroy()},[successMessage]);
 return <div ref={host} className="pull-refresh" data-state={state}>
 <button type="button" className="pull-refresh-access" disabled={busy}>Обновить список</button>
 <div className="pull-refresh-status" role="status" aria-live="polite" aria-atomic="true">{status}</div>
 <div className="pull-refresh-indicator" aria-hidden="true"><svg viewBox="0 0 24 24"><g className="pull-refresh-arrow"><path d="M12 5v14m-6-6 6 6 6-6"/></g><g className="pull-refresh-spin"><path d="M12 3a9 9 0 1 1-9 9"/></g><g className="pull-refresh-check"><path d="m5 12 4 4L19 6"/></g></svg></div>
 <div className="pull-refresh-error" hidden={!error}><span>Не удалось обновить список.</span><button type="button">Повторить</button></div>
 <main id="content" className="content" ref={list} aria-busy={state==='loading'}>{children}</main>
 </div>
}
