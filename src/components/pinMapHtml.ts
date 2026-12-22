// Leaflet page for the pin map. Pins come in as JSON; taps go back to the app.
export interface Pin {
  id: string;
  lat: number;
  lng: number;
  color: string;
  label: string;
}

export function pinMapHtml(pins: Pin[], attribution: string) {
  // JSON inside a <script>: escape "<" so a name can never close the tag.
  const data = JSON.stringify(pins).replace(/</g, '\\u003c');
  return `<!doctype html><html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<style>html,body,#m{height:100%;margin:0}.pin{width:16px;height:16px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}.pin.on{width:22px;height:22px;margin:-3px 0 0 -3px;border-color:#2A1B10}</style>
</head><body><div id="m"></div><script>
var pins=${data};
function send(id){var msg=JSON.stringify({id:id});if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(msg);else if(window.parent)window.parent.postMessage(msg,'*');}
var map=L.map('m',{zoomControl:true,attributionControl:true}).setView([26.14,-81.79],11);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:${JSON.stringify(attribution)}}).addTo(map);
var marks={},current=null;
function icon(c,on){return L.divIcon({className:'',html:'<div class="pin'+(on?' on':'')+'" style="background:'+c+'"></div>',iconSize:[16,16],iconAnchor:[8,8]});}
var group=L.featureGroup().addTo(map);
pins.forEach(function(p){var m=L.marker([p.lat,p.lng],{icon:icon(p.color),title:p.label,keyboard:false});m.on('click',function(){select(p.id);send(p.id);});m.addTo(group);marks[p.id]={m:m,p:p};});
function select(id){if(current&&marks[current])marks[current].m.setIcon(icon(marks[current].p.color));current=id;if(marks[id])marks[id].m.setIcon(icon(marks[id].p.color,true));}
window.lbnSelect=select;
// Start on Naples; zoom out to see Sanibel, Marco and the Everglades.
map.setView([26.16,-81.79],12);
</script></body></html>`;
}
