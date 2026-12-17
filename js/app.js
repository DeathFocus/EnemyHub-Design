import "./navigation.js?v=bd93cda5";
import "./interactions.js?v=06";

function fitViewport(){const v=window.visualViewport;const h=Math.min(window.innerHeight,v?v.height:window.innerHeight);if(h>0)document.documentElement.style.setProperty('--available-height',h+'px');}
fitViewport();window.addEventListener('resize',fitViewport);window.visualViewport?.addEventListener('resize',fitViewport);window.addEventListener('pageshow',fitViewport);

// Keep floating action clear of the currently visible card actions.
const list=document.getElementById('content'),fab=document.querySelector('.create-button');
function avoidOverlap(){const r=fab.getBoundingClientRect();const overlap=[...list.querySelectorAll('.text-action')].some(b=>{const q=b.getBoundingClientRect();return q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top});fab.style.visibility=overlap?'hidden':'visible';}
list.addEventListener('scroll',avoidOverlap,{passive:true});window.addEventListener('resize',avoidOverlap);requestAnimationFrame(avoidOverlap);
