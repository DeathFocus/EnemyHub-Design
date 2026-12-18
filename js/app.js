import '../src/Panels.jsx';
import '../src/mountToast.jsx';
import '../src/mountBottomNav.jsx';
import '../components/wheel.js';
import '../src/Events.jsx';

function fitViewport(){const v=window.visualViewport;const h=Math.min(window.innerHeight,v?v.height:window.innerHeight);if(h>0)document.documentElement.style.setProperty('--available-height',h+'px');}
fitViewport();window.addEventListener('resize',fitViewport);window.visualViewport?.addEventListener('resize',fitViewport);window.addEventListener('pageshow',fitViewport);

import('../src/CreateEvent.jsx').catch(error=>{console.error('Create event initialization failed',error);});
