// Leaflet page for the live tour map: numbered stops, the route between them
// and a blue "you are here" dot that the app moves with lbnMe(lat, lng, acc).
// The map stays framed on the tour and never recenters on the visitor, so the
// map tiles it loads never give away where they are.
export interface TourPin {
  n: number;
  lat: number;
  lng: number;
  label: string;
}

export function tourMapHtml(stops: TourPin[], attribution: string) {
  // JSON inside a <script>: escape "<" so a name can never close the tag.
  const data = JSON.stringify(stops).replace(/</g, '\\u003c');
  return `<!doctype html><html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<style>html,body,#m{height:100%;margin:0}
.stop{width:26px;height:26px;border-radius:50%;background:#1F4D3A;color:#fff;font:700 13px/26px sans-serif;text-align:center;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)}
.stop.on{background:#F2B544;color:#2A1B10;transform:scale(1.25)}
.me{width:16px;height:16px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 0 2px rgba(26,115,232,.35)}</style>
</head><body><div id="m"></div><script>
var stops=${data};
function send(o){var msg=JSON.stringify(o);if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(msg);else if(window.parent)window.parent.postMessage(msg,'*');}
var map=L.map('m',{zoomControl:true,attributionControl:true});
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:${JSON.stringify(attribution)}}).addTo(map);
var marks={},current=null,me=null,ring=null;
function icon(n,on){return L.divIcon({className:'',html:'<div class="stop'+(on?' on':'')+'">'+n+'</div>',iconSize:[26,26],iconAnchor:[13,13]});}
var line=L.polyline(stops.map(function(s){return [s.lat,s.lng];}),{color:'#1F4D3A',weight:3,opacity:.6,dashArray:'6 6'}).addTo(map);
stops.forEach(function(s){var m=L.marker([s.lat,s.lng],{icon:icon(s.n),title:s.label,keyboard:false});m.on('click',function(){select(s.n);send({stop:s.n});});m.addTo(map);marks[s.n]=m;});
map.fitBounds(line.getBounds(),{padding:[30,30]});
function select(n){if(current&&marks[current])marks[current].setIcon(icon(current));current=n;if(marks[n]){marks[n].setIcon(icon(n,true));}}
function lbnMe(lat,lng,acc){
  if(!me){me=L.marker([lat,lng],{icon:L.divIcon({className:'',html:'<div class="me"></div>',iconSize:[16,16],iconAnchor:[8,8]}),interactive:false,zIndexOffset:1000}).addTo(map);ring=L.circle([lat,lng],{radius:acc||30,color:'#1a73e8',weight:1,fillOpacity:.08,interactive:false}).addTo(map);}
  else{me.setLatLng([lat,lng]);ring.setLatLng([lat,lng]);ring.setRadius(acc||30);}
}
window.lbnSelect=function(n){select(n);};
window.lbnMe=lbnMe;
window.addEventListener('message',function(e){try{var d=JSON.parse(e.data);if(d.me)lbnMe(d.me[0],d.me[1],d.me[2]);if(d.select)window.lbnSelect(d.select);}catch(x){}});
</script></body></html>`;
}
