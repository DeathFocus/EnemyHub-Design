import "../components/bottom-nav.js?v=082";
import "../components/wheel.js?v=093";
import "../components/drawer.js?v=074";
import "../screens/menu.js?v=073";
import "../screens/notifications.js?v=081";
import "../screens/events.js?v=097";

function fitViewport(){const v=window.visualViewport;const h=Math.min(window.innerHeight,v?v.height:window.innerHeight);if(h>0)document.documentElement.style.setProperty('--available-height',h+'px');}
fitViewport();window.addEventListener('resize',fitViewport);window.visualViewport?.addEventListener('resize',fitViewport);window.addEventListener('pageshow',fitViewport);

import('../screens/create-event.js?v=102').catch(error=>{console.error('Create event initialization failed',error);});
