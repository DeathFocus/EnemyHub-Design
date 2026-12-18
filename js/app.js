import "../components/bottom-nav.js?v=080";
import "../components/wheel.js?v=073";
import "../components/drawer.js?v=074";
import "../screens/menu.js?v=073";
import "../screens/notifications.js?v=074";
import "../screens/events.js?v=073";
import "../components/emblem-preview.js?v=075";

function fitViewport(){const v=window.visualViewport;const h=Math.min(window.innerHeight,v?v.height:window.innerHeight);if(h>0)document.documentElement.style.setProperty('--available-height',h+'px');}
fitViewport();window.addEventListener('resize',fitViewport);window.visualViewport?.addEventListener('resize',fitViewport);window.addEventListener('pageshow',fitViewport);
