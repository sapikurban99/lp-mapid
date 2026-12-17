{
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const demo=document.getElementById('demo');
const fmt=n=>Number(n).toLocaleString('en-US',{maximumFractionDigits:1});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let rnd=(()=>{let s=20261127;return()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>14)>>>0)/4294967296))})();
const ML=window.maplibregl;
const STYLE='https://basemap.mapid.io/styles/street-2d-building/style.json?key=67aacc7e051d92f468af03c4';
const FALLBACK_STYLE={version:8,sources:{},layers:[{id:'bg',type:'background',paint:{'background-color':'#eceae4'}}]};
const map=new ML.Map({container:'d-map',style:STYLE,center:[24.944,60.171],zoom:14,maxZoom:19,scrollZoom:false,dragRotate:false,pitchWithRotate:false,touchPitch:false,maxPitch:0,attributionControl:false});
map.on('styleimagemissing',e=>{if(!map.hasImage(e.id))map.addImage(e.id,{width:1,height:1,data:new Uint8Array(4)})});
map.touchZoomRotate.disableRotation();map.keyboard.disableRotation();
// Single attribution: MAPID only (the default control would also list the style source credits).
map.addControl({onAdd(){const d=document.createElement('div');d.className='maplibregl-ctrl maplibregl-ctrl-attrib';d.innerHTML='<div class="maplibregl-ctrl-attrib-inner"><a href="https://mapid.co.id/" target="_blank" rel="noopener">&copy; MAPID Maps</a></div>';return d},onRemove(){}},'bottom-right');
const cv=map.getCanvas();cv.addEventListener('focus',()=>map.scrollZoom.enable());cv.addEventListener('blur',()=>map.scrollZoom.disable());
let styleOk=false;const ready=new Promise(res=>{map.once('load',()=>{styleOk=true;res()});setTimeout(()=>{if(!styleOk){console.warn('Basemap style did not load, using a plain background.');map.setStyle(FALLBACK_STYLE);map.once('style.load',res)}},8000)});
// Overlays: each one is a GeoJSON source with fill, line and circle layers. Styles are baked into feature properties.
const DEF={color:'#3388ff',weight:3,opacity:1,fillOpacity:.2};let UID=0;const TIPS=new Set();
const POLY=['in',['geometry-type'],['literal',['Polygon','MultiPolygon']]],PT=['in',['geometry-type'],['literal',['Point','MultiPoint']]];
function bake(fc,o){const fs=(fc.type==='FeatureCollection'?fc.features:[fc.type==='Feature'?fc:{type:'Feature',properties:{},geometry:fc}]).filter(x=>x&&x.geometry);
 return{type:'FeatureCollection',features:fs.map(x=>{const t=x.geometry.type,pt=t==='Point'||t==='MultiPoint',ln=t.includes('LineString');const st=Object.assign({},DEF,pt?{radius:10}:{},pt&&o.point?o.point(x):(typeof o.style==='function'?o.style(x):o.style||{}));const sk=st.stroke!==false;
  return{type:'Feature',geometry:x.geometry,properties:Object.assign({},x.properties,{_lc:st.color,_lw:sk?st.weight:0,_lo:sk?st.opacity:0,_fc:st.fillColor||st.color,_fo:ln?0:st.fillOpacity,_r:st.radius||0,_tip:o.tip?String(o.tip(x)||''):''})}})}}
function geo(fc,o={}){const h={id:'ov'+(++UID),on:false,data:bake(fc,o),
 add(){if(h.on)return h;const id=h.id;map.addSource(id,{type:'geojson',data:h.data});
  map.addLayer({id:id+'-f',type:'fill',source:id,filter:POLY,paint:{'fill-color':['get','_fc'],'fill-opacity':['get','_fo']}});
  map.addLayer({id:id+'-l',type:'line',source:id,filter:['!',PT],paint:Object.assign({'line-color':['get','_lc'],'line-width':['get','_lw'],'line-opacity':['get','_lo']},o.dash?{'line-dasharray':o.dash}:{})});
  map.addLayer({id:id+'-c',type:'circle',source:id,filter:PT,paint:{'circle-radius':['get','_r'],'circle-color':['get','_fc'],'circle-opacity':['get','_fo'],'circle-stroke-color':['get','_lc'],'circle-stroke-width':['get','_lw'],'circle-stroke-opacity':['get','_lo']}});
  h.on=true;if(o.tip)TIPS.add(id);focusTop();return h},
 remove(){if(!h.on)return;['-c','-l','-f'].forEach(s=>{if(map.getLayer(h.id+s))map.removeLayer(h.id+s)});if(map.getSource(h.id))map.removeSource(h.id);TIPS.delete(h.id);h.on=false},
 set(nfc){h.data=bake(nfc,o);if(h.on)map.getSource(h.id).setData(h.data)}};return h}
function label(ll,text){const el=document.createElement('div');el.className='d-lbl';el.textContent=text;const m=new ML.Marker({element:el,anchor:'bottom',offset:[0,-14]}).setLngLat(ll);return{add(){m.addTo(map)},remove(){m.remove()}}}
function group(){const items=new Set();return{add(x){items.add(x);x.add();return x},clearLayers(){items.forEach(x=>x.remove());items.clear()}}}
function fitTo(fc,pad=0,dur){let b;try{b=turf.bbox(fc)}catch(_){return}if(!b.every(Number.isFinite))return;map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad,maxZoom:18,duration:reduce?0:(dur??500)})}
const tip=new ML.Popup({closeButton:false,closeOnClick:false,className:'d-tip',offset:12,maxWidth:'260px'});
map.on('mousemove',e=>{const ids=[...TIPS].flatMap(i=>[i+'-c',i+'-f',i+'-l']).filter(i=>map.getLayer(i));const hit=ids.length?map.queryRenderedFeatures(e.point,{layers:ids}).find(x=>x.properties._tip):null;cv.style.cursor=hit?'pointer':'';if(hit)tip.setLngLat(e.lngLat).setText(hit.properties._tip).addTo(map);else tip.remove()});
cv.addEventListener('mouseleave',()=>tip.remove());
let fitted=false;const fill=()=>{const [w,s,e,n]=OSM.bbox,c=map.getContainer(),W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;map.jumpTo({center:[(w+e)/2,(s+n)/2]});const a=map.project([w,n]),b=map.project([e,s]),pw=Math.abs(b.x-a.x),ph=Math.abs(b.y-a.y);if(!pw||!ph)return;map.jumpTo({zoom:map.getZoom()+Math.log2(Math.max(W/pw,H/ph))-.25})};new ResizeObserver(()=>{map.resize();if(OSM&&styleOk&&!fitted){fill();}}).observe(document.getElementById('d-map'));
window.mapidFitMap=()=>{map.resize();if(OSM&&styleOk){fill();fitted=true}};
new IntersectionObserver((en,ob)=>{if(en[0].isIntersecting&&OSM){map.resize();fill();fitted=true;ob.disconnect()}},{threshold:.2}).observe(document.getElementById('d-map'));
let OSM,G,over={},result=group(),focus,focusLL=null,camTimer=null,busy=false;
const CATC={food:'#c2410c',retail:'#7c3aed',service:'#0f766e',health:'#be123c',education:'#a16207',parking:'#475569',transport:'#0369a1',culture:'#9d174d'};
const D={};
function dummy(){
 const [w,s,e,n]=OSM.bbox,rx=()=>w+(e-w)*(.08+.84*rnd()),ry=()=>s+(n-s)*(.08+.84*rnd());
 D.warehouses=turf.featureCollection(['Depot A','Depot B','Depot C','Depot D'].map(nm=>turf.point([rx(),ry()],{name:nm})));
 D.warehouses.features.push(turf.clone(D.warehouses.features[1]));
 const cx=(w+e)/2,cy=(s+n)/2;
 D.customers=turf.featureCollection(Array.from({length:260},(_,i)=>{const a=rnd()*6.283,r=Math.sqrt(rnd())*.48;return turf.point([cx+Math.cos(a)*r*(e-w),cy+Math.sin(a)*r*(n-s)],{id:'C'+(i+1)})}).filter(f=>{const c=f.geometry.coordinates;return c[0]>w&&c[0]<e&&c[1]>s&&c[1]<n}));
 const sw=D.customers.features[5].geometry.coordinates;D.customers.features[5].geometry.coordinates=[sw[1],sw[0]];
 D.customers.features.push(turf.clone(D.customers.features[10]),turf.clone(D.customers.features[11]));
 const nodes=G.nodes;D.cctv=turf.featureCollection(Array.from({length:10},(_,i)=>{const p=nodes[Math.floor(rnd()*nodes.length)];return turf.point(p,{name:'CAM-'+String(i+1).padStart(2,'0'),base:20+Math.round(rnd()*60)})}));
 const pts=[];for(let i=0;i<=20;i++){const x=w+(e-w)*i/20;pts.push([x,s+(n-s)*(.2+.07*Math.sin(i*1.3))])}
 D.flood=turf.featureCollection([turf.polygon([[[w,s],...pts,[e,s],[w,s]]],{name:'Dummy flood zone (1 in 50 year)'})]);
 D.pois=OSM.pois;
}
const LAYERS=[{k:'pois',n:'Places (shops, cafes, services)',tag:'OSM',c:'#c2410c',on:false},{k:'warehouses',n:'Warehouses',tag:'dummy',c:'#111827',on:true},{k:'customers',n:'Customers',tag:'dummy',c:'#7a7a7a',on:true},{k:'cctv',n:'CCTV cameras',tag:'dummy',c:'#1e7a3c',on:false},{k:'flood',n:'Flood zone',tag:'dummy',c:'#2563eb',on:false}];
function drawLayer(k){
 if(over[k])over[k].remove();const fc=D[k];if(!fc)return;
 let lay;
 if(k==='flood')lay=geo(fc,{style:{color:'#2563eb',weight:1,fillColor:'#2563eb',fillOpacity:.18},dash:[4,4]});
 else if(k==='upload')lay=geo(fc,{style:{color:'#db2777',weight:2,fillOpacity:.15},point:()=>({radius:4,color:'#db2777',weight:1,fillOpacity:.8})});
 else lay=geo(fc,{point:f=>k==='warehouses'?{radius:7,color:'#fff',weight:2,fillColor:'#111827',fillOpacity:1}:k==='cctv'?{radius:6,color:'#fff',weight:1.5,fillColor:'#1e7a3c',fillOpacity:1}:k==='pois'?{radius:3,stroke:false,fillColor:CATC[f.properties.cat]||'#666',fillOpacity:.85}:{radius:3,stroke:false,fillColor:'#7a7a7a',fillOpacity:.7},tip:f=>f.properties.name||f.properties.id||f.properties.kind});
 over[k]=lay;
}
function layerUI(){
 const all=[...LAYERS];if(D.upload)all.push({k:'upload',n:D.uploadName,tag:'yours',c:'#db2777',on:true});
 $('#layers').innerHTML=all.map(l=>`<label class="lyr"><input type="checkbox" data-k="${l.k}" ${(over[l.k]&&over[l.k].on)||(!over[l.k]&&l.on)?'checked':''}><span class="sw" style="background:${l.c}"></span>${esc(l.n)}<span class="tag">${esc(l.tag)}</span></label>`).join('');
 all.forEach(l=>{if(!over[l.k]){drawLayer(l.k);if(l.on)over[l.k].add()}});
}
function updSum(){const n=document.querySelectorAll('#layers input:checked').length;$('#d-lsum').textContent=`Data sources · ${n} on`}
$('#layers').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;e.target.checked?over[k].add():over[k].remove();updSum()});
function setFocus(ll){focusLL=ll;if(focus)focus.remove();focus=geo(turf.point(ll),{point:()=>({radius:9,color:'#fff',weight:3,fillColor:'#1b659d',fillOpacity:1}),tip:()=>'Focus point (click the map to move it)'}).add()}
function focusTop(){if(focus&&focus.on)['-f','-l','-c'].forEach(s=>{if(map.getLayer(focus.id+s))map.moveLayer(focus.id+s)})}
map.on('click',e=>{if(OSM&&D.warehouses)setFocus([e.lngLat.lng,e.lngLat.lat])});
// ---------- accuracy ----------
function check(name,fc){
 const [w,s,e,n]=OSM.bbox,pad=.01,inb=c=>c[0]>w-pad&&c[0]<e+pad&&c[1]>s-pad&&c[1]<n+pad;
 const r={name,total:fc.features.length,swapped:0,dupes:0,invalid:0,outside:0};const seen=new Set();const keep=[];
 for(const f0 of fc.features){const f=turf.clone(f0);if(!f.geometry){r.invalid++;continue}
  if(f.geometry.type==='Point'){let c=f.geometry.coordinates;if(!inb(c)&&inb([c[1],c[0]])){f.geometry.coordinates=[c[1],c[0]];r.swapped++;c=f.geometry.coordinates}
   if(Math.abs(c[0])>180||Math.abs(c[1])>90){r.invalid++;continue}
   const key=c[0].toFixed(6)+','+c[1].toFixed(6)+','+(f.properties&&f.properties.name||'');if(seen.has(key)){r.dupes++;continue}seen.add(key);
   if(!inb(c)){r.outside++;continue}}
  else{try{const kinks=(f.geometry.type==='Polygon')?turf.kinks(f).features.length:0;if(kinks){r.invalid++;f.geometry=turf.buffer(f,0)?.geometry||f.geometry}}catch(_){r.invalid++}}
  keep.push(f)}
 r.fc=turf.featureCollection(keep);return r;
}
// ---------- graph ----------
function nearestNode(pt){let b=0,bd=1e9;G.nodes.forEach((n,i)=>{const d=(n[0]-pt[0])**2+((n[1]-pt[1])*2)**2;if(d<bd){bd=d;b=i}});return b}
function dijkstra(src,max){const N=G.nodes.length,dist=new Float64Array(N).fill(Infinity),adj=G.adj;dist[src]=0;const q=[[0,src]];
 while(q.length){let mi=0;for(let i=1;i<q.length;i++)if(q[i][0]<q[mi][0])mi=i;const [d,u]=q.splice(mi,1)[0];if(d>dist[u]||d>max)continue;for(const [v,l] of adj[u]){const nd=d+l;if(nd<dist[v]&&nd<=max){dist[v]=nd;q.push([nd,v])}}}return dist}
const INTENTS=[
 {k:'live',re:/cctv|vehicle|kendaraan|traffic|lalu ?lintas|live|right now|sekarang|command/i,name:'Count live objects',out:'command'},
 {k:'best',re:/best|terbaik|cocok|new branch|cabang|site|where should/i,name:'Find best location',out:'map'},
 {k:'flood',re:/flood|banjir|risk|risiko|rawan/i,name:'Find risk zones',out:'dashboard'},
 {k:'reach',re:/reach|jangkau|minute|menit|walk|jalan kaki|isochrone/i,name:'Reach area',out:'map'},
 {k:'combine',re:/combine|gabung|dissolve|merge|per type|per jenis/i,name:'Combine areas',out:'dashboard'},
 {k:'compare',re:/compare|bandingkan|versus|\bvs\b/i,name:'Compare areas',out:'dashboard'},
 {k:'around',re:/around|sekitar|near|dekat|within|radius|radius/i,name:'What is around',out:'dashboard'}];
const num=(q,re,d)=>{const m=q.match(re);return m?parseFloat(m[1]):d};
function ensureLayer(k){if(over[k]&&!over[k].on){over[k].add();const cb=document.querySelector(`[data-k="${k}"]`);if(cb)cb.checked=true}}
const LABEL={pois:'OSM places',warehouses:'Warehouses (dummy)',customers:'Customers (dummy)',cctv:'CCTV (dummy)',flood:'Flood zone (dummy)',buildings:'OSM buildings',landuse:'OSM land use'};
function custs(){return check(LABEL.customers,D.customers).fc}
function fp(){return focusLL||D.warehouses.features[0].geometry.coordinates}
const SK={
 around(q){const r=num(q,/(\d+(?:\.\d+)?)\s*(?:m\b|meter)/i,300),pt=turf.point(fp()),buf=turf.buffer(pt,r/1000,{units:'kilometers',steps:32});
  const inP=turf.pointsWithinPolygon(OSM.pois,buf),inC=turf.pointsWithinPolygon(custs(),buf),by={};inP.features.forEach(f=>by[f.properties.cat]=(by[f.properties.cat]||0)+1);
  if(D.upload)var inU=turf.pointsWithinPolygon(turf.featureCollection(D.upload.features.filter(f=>f.geometry&&f.geometry.type==='Point')),buf);
  const fc=turf.featureCollection([buf,...inP.features]);
  return{fc,uses:['pois','customers',...(D.upload?['upload']:[])],params:`radius ${r} m`,method:'buffer + point-in-polygon',
   steps:[['Take the focus point',['point']],[`Draw a ${r} m zone`,['buffer']],['Find places and customers inside',['clip','spatial join']],['Count by category',['group by','count']]],
   kpis:[['Places inside',inP.features.length],['Customers inside',inC.features.length],['Zone area',fmt(turf.area(buf)/1e4)+' ha'],['Your data inside',D.upload?inU.features.length:'none']],
   bars:Object.entries(by).sort((a,b)=>b[1]-a[1]),
   story:[['The zone',`A ${r} m zone around the focus point covers ${fmt(turf.area(buf)/1e4)} ha.`,buf],['What is there',`${inP.features.length} places, mostly ${Object.entries(by).sort((a,b)=>b[1]-a[1])[0]?.[0]||'none'}.`,buf],['Who is there',`${inC.features.length} dummy customers fall inside the zone.`,buf]],
   draw(){result.add(geo(buf,{style:{color:'#1b659d',weight:2,fillColor:'#1b659d',fillOpacity:.08}}));result.add(geo(inP,{point:f=>({radius:5,color:'#fff',weight:1,fillColor:CATC[f.properties.cat]||'#666',fillOpacity:1}),tip:f=>f.properties.name||f.properties.kind}));fitTo(buf,30)}}},
 reach(q){const m=num(q,/(\d+)\s*(?:min|menit)/i,10),speed=80,src=nearestNode(fp()),dist=dijkstra(src,m*speed);
  const pts=[];dist.forEach((d,i)=>{if(d<=m*speed)pts.push(turf.point(G.nodes[i]))});const pfc=turf.featureCollection(pts);
  let poly=pts.length>3?(turf.concave(pfc,{maxEdge:.12,units:'kilometers'})||turf.convex(pfc)):turf.buffer(turf.point(fp()),.05);poly=turf.buffer(poly,.02,{units:'kilometers'});
  const inC=turf.pointsWithinPolygon(custs(),poly),inP=turf.pointsWithinPolygon(OSM.pois,poly);
  return{fc:turf.featureCollection([poly]),uses:['customers','pois'],params:`${m} min walk at 4.8 km/h`,method:'network shortest path (Dijkstra) on OSM footways',assume:[['walking speed 4.8 km/h, no waiting at crossings',6]],
   steps:[['Snap the focus point to the street network',['nearest node']],[`Walk every path up to ${m*speed} m`,['network analysis','dijkstra']],['Wrap the reached streets in an area',['concave hull','buffer']],['Count customers and places inside',['spatial join','count']]],
   kpis:[['Customers reached',inC.features.length],['Places reached',inP.features.length],['Street nodes reached',pts.length],['Area',fmt(turf.area(poly)/1e4)+' ha']],
   bars:[['Customers',inC.features.length],['Places',inP.features.length]],
   story:[['Start',`We start from the focus point and walk the real OSM street network.`,poly],['The reach',`In ${m} minutes you cover about ${fmt(turf.area(poly)/1e4)} ha.`,poly],['Who you reach',`${inC.features.length} dummy customers live inside it.`,poly]],
   draw(){result.add(geo(poly,{style:{color:'#1b659d',weight:2,fillColor:'#1b659d',fillOpacity:.15}}));result.add(geo(inC,{point:()=>({radius:4,color:'#fff',weight:1,fillColor:'#1b659d',fillOpacity:1})}));fitTo(poly,30)}}},
 best(q){const n=num(q,/(\d+)\s*(?:best|terbaik|spots|lokasi|sites)/i,5),cats=/cafe|kopi|coffee|restaurant|food/i.test(q)?['food']:['retail','food'],bb=OSM.bbox;
  const grid=turf.hexGrid(bb,.09,{units:'kilometers'}),C=custs(),comp=turf.featureCollection(OSM.pois.features.filter(f=>cats.includes(f.properties.cat))),avoid=/flood|banjir/i.test(q);
  const cells=grid.features.map(c=>{const d=turf.pointsWithinPolygon(C,c).features.length,k=turf.pointsWithinPolygon(comp,c).features.length;const ctr=turf.centroid(c);const fl=avoid&&turf.booleanPointInPolygon(ctr,D.flood.features[0]);return{c,d,k,fl,ctr}}).filter(x=>!x.fl&&x.d>0);
  const md=Math.max(...cells.map(x=>x.d)),mk=Math.max(1,...cells.map(x=>x.k));cells.forEach(x=>x.s=Math.round(100*(.7*x.d/md-.3*x.k/mk+.3)));cells.sort((a,b)=>b.s-a.s);const top=cells.slice(0,n);
  return{fc:turf.featureCollection(top.map((x,i)=>turf.point(x.ctr.geometry.coordinates,{rank:i+1,score:x.s,customers:x.d,competitors:x.k}))),uses:['customers','pois',...(avoid?['flood']:[])],params:`top ${n}, ${avoid?'flood zone excluded, ':''}competition: ${cats.join(' + ')}`,method:'hex grid weighted overlay (70% demand, 30% competition)',assume:[['weights 70/30 are a starting point, tune them per business',8]],
   steps:[['Split the area into 90 m hexagons',['hex grid']],['Count customers per cell',['spatial join','count']],['Count competitors per cell',['spatial join','count']],...(avoid?[['Drop cells in the flood zone',['overlay','erase']]]:[]),['Score and rank',['weighted score','rank']]],
   kpis:[['Cells scored',cells.length],['Best score',top[0]?.s??0],['Customers in top cells',top.reduce((a,x)=>a+x.d,0)],['Competitors in top cells',top.reduce((a,x)=>a+x.k,0)]],
   bars:top.map((x,i)=>['Spot '+(i+1),x.s]),
   story:top.slice(0,3).map((x,i)=>[`Spot ${i+1}`,`Score ${x.s}: ${x.d} customers and ${x.k} competitors in this cell.`,x.c]),
   draw(){result.add(geo(turf.featureCollection(cells.slice(0,40).map(x=>({...x.c,properties:{s:x.s}}))),{style:f=>({stroke:false,fillColor:'#1b659d',fillOpacity:Math.max(.04,f.properties.s/400)})}));result.add(geo(turf.featureCollection(top.map(x=>x.ctr)),{point:()=>({radius:12,color:'#fff',weight:2,fillColor:'#1b659d',fillOpacity:1})}));top.forEach((x,i)=>result.add(label(x.ctr.geometry.coordinates,`Spot ${i+1}, score ${x.s}`)));fitTo(turf.featureCollection(top.map(x=>x.c)),60)}}},
 flood(q){const z=D.flood.features[0],B=OSM.buildings.features.filter(b=>{try{return turf.booleanIntersects(b,z)}catch(_){return false}}),inC=turf.pointsWithinPolygon(custs(),z);
  const area=B.reduce((a,b)=>a+turf.area(b),0),types={};B.forEach(b=>{const t=b.properties.building||'yes';types[t]=(types[t]||0)+1});
  return{fc:turf.featureCollection([z,...B]),uses:['flood','customers'],params:'dummy 1 in 50 year zone',method:'polygon overlay (intersects)',assume:[['flood zone is a dummy shape, not a hydrological model',15]],
   steps:[['Load the flood zone',['read polygon']],['Find buildings touching it',['overlay','intersects']],['Find customers inside',['point-in-polygon']],['Sum the exposed floor print',['area','sum']]],
   kpis:[['Buildings at risk',B.length],['Of all buildings',Math.round(100*B.length/OSM.buildings.features.length)+'%'],['Footprint at risk',fmt(area/1e4)+' ha'],['Customers at risk',inC.features.length]],
   bars:Object.entries(types).sort((a,b)=>b[1]-a[1]).slice(0,6),
   story:[['The hazard','A dummy 1 in 50 year flood zone along the southern shore.',z],['What is exposed',`${B.length} buildings, ${fmt(area/1e4)} ha of footprint, touch the zone.`,z],['People affected',`${inC.features.length} dummy customers live inside it.`,z]],
   draw(){result.add(geo(z,{style:{color:'#2563eb',weight:1,fillColor:'#2563eb',fillOpacity:.18}}));result.add(geo(turf.featureCollection(B),{style:{color:'#c62828',weight:1,fillColor:'#c62828',fillOpacity:.65}}));fitTo(z)}}},
 combine(q){const flat=turf.flatten(OSM.landuse).features.filter(f=>f.geometry.type==='Polygon').map(f=>({...f,properties:{t:f.properties.landuse||'other'}}));let dis;try{dis=turf.dissolve(turf.featureCollection(flat),{propertyName:'t'})}catch(_){dis=turf.featureCollection(flat)}
  const by={};dis.features.forEach(f=>by[f.properties.t]=(by[f.properties.t]||0)+turf.area(f)/1e4);const pal=['#1b659d','#16a34a','#a16207','#7c3aed','#be123c','#0f766e','#475569'];const keys=Object.keys(by).sort((a,b)=>by[b]-by[a]);
  return{fc:dis,uses:[],params:`${flat.length} parts into ${dis.features.length}`,method:'dissolve by attribute',
   steps:[['Split multipart shapes',['flatten']],['Group by land use type',['group by']],['Merge touching shapes',['merge','dissolve']],['Measure each type',['area']]],
   kpis:[['Input parts',flat.length],['After dissolve',dis.features.length],['Types',keys.length],['Total area',fmt(Object.values(by).reduce((a,b)=>a+b,0))+' ha']],
   bars:keys.slice(0,7).map(k=>[k,+by[k].toFixed(2)]),
   story:keys.slice(0,3).map(k=>[k,`${fmt(by[k])} ha of ${k} after merging.`,turf.featureCollection(dis.features.filter(f=>f.properties.t===k))]),
   draw(){result.add(geo(dis,{style:f=>({color:'#fff',weight:1,fillColor:pal[keys.indexOf(f.properties.t)%pal.length],fillOpacity:.7}),tip:f=>f.properties.t}))}}},
 compare(q){const [w,s,e,n]=OSM.bbox,mx=(w+e)/2,W=turf.bboxPolygon([w,s,mx,n]),E=turf.bboxPolygon([mx,s,e,n]);
  const st=p=>({places:turf.pointsWithinPolygon(OSM.pois,p).features.length,customers:turf.pointsWithinPolygon(custs(),p).features.length,buildings:OSM.buildings.features.filter(b=>turf.booleanPointInPolygon(turf.centroid(b),p)).length});const a=st(W),b=st(E);
  return{fc:turf.featureCollection([{...W,properties:{side:'west',...a}},{...E,properties:{side:'east',...b}}]),uses:['pois','customers'],params:'split at the middle longitude',method:'zonal statistics',
   steps:[['Split the area in two',['bbox split']],['Count inside each side',['zonal statistics','spatial join']],['Put the numbers side by side',['compare']]],
   kpis:[['Places west / east',`${a.places} / ${b.places}`],['Customers west / east',`${a.customers} / ${b.customers}`],['Buildings west / east',`${a.buildings} / ${b.buildings}`],['Bigger side',a.places+a.customers>b.places+b.customers?'West':'East']],
   bars:[['Places W',a.places],['Places E',b.places],['Customers W',a.customers],['Customers E',b.customers]],
   story:[['West side',`${a.places} places and ${a.customers} customers.`,W],['East side',`${b.places} places and ${b.customers} customers.`,E]],
   draw(){result.add(geo(W,{style:{color:'#121212',weight:2,fillColor:'#121212',fillOpacity:.05}}));result.add(geo(E,{style:{color:'#1b659d',weight:2,fillColor:'#1b659d',fillOpacity:.08}}))}}},
 live(q){ensureLayer('cctv');return{fc:D.cctv,uses:['cctv'],params:'simulated feed, updates every 2 s',method:'object counts per camera, geofenced',assume:[['counts are simulated, not a real video feed',10]],
   steps:[['Connect to the camera feeds',['live feed']],['Detect vehicles in each frame',['object detection']],['Assign counts to each camera zone',['geofence','aggregation']],['Raise alerts over the threshold',['rule']]],
   kpis:[],bars:[],story:[['Live','The command center tab updates every 2 seconds.',D.cctv]],
   draw(){fitTo(D.cctv,40)}}}
};
// ---------- scripted replies ----------
const SUGG=['What is within 300 m of the focus point?','Which customers can reach the focus point in a 10 minute walk?','Where are the 5 best spots for a new cafe? Avoid the flood zone.','Which buildings are at risk of flooding?','How many vehicles are at our CCTV points right now?','Tell the flood risk as a story map.','Combine the land use areas by type.','Compare the west and east side of the area.','Every Monday at 7am, check which buildings are at risk of flooding and email me.'];
const SAY={
 around:r=>{const k=r.kpis;const top=r.bars[0]?r.bars[0][0]:'none';return `Within ${r.params.replace('radius ','')} of the focus point I found ${k[0][1]} places and ${k[1][1]} customers. Most of the places are ${top}. The zone covers ${k[2][1]}.`},
 reach:r=>`On foot, ${r.params.split(' at')[0]} from the focus point covers about ${r.kpis[3][1]}. You reach ${r.kpis[0][1]} customers and ${r.kpis[1][1]} places along real OSM streets.`,
 best:r=>{const b=r.bars;return b.length?`Here are the ${b.length} best spots. Spot 1 scores ${b[0][1]} out of 100, ranked on customer demand against nearby competitors.${/flood zone excluded/.test(r.params)?' Cells inside the flood zone were left out.':''}`:'No cell had enough customers to score.'},
 flood:r=>`${r.kpis[0][1]} buildings (${r.kpis[1][1]} of the area) touch the flood zone, with ${r.kpis[2][1]} of footprint. ${r.kpis[3][1]} customers live inside it.`,
 combine:r=>`I merged ${r.kpis[0][1]} land use parts into ${r.kpis[1][1]} shapes across ${r.kpis[2][1]} types. The largest is ${r.bars[0][0]} at ${fmt(r.bars[0][1])} ha.`,
 compare:r=>`West has ${r.kpis[0][1].split(' / ')[0]} places and ${r.kpis[1][1].split(' / ')[0]} customers. East has ${r.kpis[0][1].split(' / ')[1]} places and ${r.kpis[1][1].split(' / ')[1]} customers. ${r.kpis[3][1]} is busier overall.`,
 live:()=>`I connected to your 10 camera feeds. Live counts are in the command center below and on the map; cameras over 70 vehicles a minute turn red.`};
const log=$('#d-log');
function add(html,cls){const d=document.createElement('div');d.className='d-msg '+cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
const wait=ms=>new Promise(r=>setTimeout(r,reduce?0:ms));
async function typeInto(el,text){if(reduce){el.textContent=text;return}const w=text.split(' ');el.textContent='';for(let i=0;i<w.length;i++){el.textContent+=(i?' ':'')+w[i];log.scrollTop=log.scrollHeight;await wait(28)}}

const SICON=['customer_profile_map','service_area_check','site_scout','hazard_exposure','live_ops_monitor','board_story','dissolve','kpi_map_dashboard','automation'];
const SKILL={best:'site_scout',reach:'service_area_check',flood:'hazard_exposure',live:'live_ops_monitor',around:'customer_profile_map',compare:'kpi_map_dashboard'};
window.mapidAsk=q=>{if(window.mapidShowProduct)window.mapidShowProduct('agent');const d=document.getElementById('demo');d.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});setTimeout(()=>{if(!busy)ask(q)},reduce?0:500)};
const FOLLOW={around:[1,2],reach:[0,3],best:[3,4],flood:[5,2],combine:[7,0],compare:[6,4],live:[3,0]};
function sugList(idx,head){return (head?`<p class="d-sugs-h">${esc(head)}</p>`:'')+`<div class="d-sugs">${idx.map(i=>`<button type="button" data-i="${i}"><span>${esc(SUGG[i])}</span><small>${esc(SICON[i])}</small></button>`).join('')}</div>`}
log.addEventListener('click',e=>{const b=e.target.closest('.d-sugs [data-i]');if(b&&!busy)ask(SUGG[b.dataset.i])});
$('#d-ex').addEventListener('click',()=>{if(busy)return;add(sugList([0,1,2,3,4,5,6,7,8],'All example questions'),'d-bot')});
function welcome(){log.innerHTML='';add('<p>Hi, I am the MAPID Agent demo. Ask me about this map in plain words. I will show my plan, check the data, then answer.</p>'+sugList([0,2,3,8],'Try one of these'),'d-bot')}
$('#d-new').addEventListener('click',()=>{if(busy)return;clearInterval(camTimer);result.clearLayers();setRes('');welcome();$('#d-q').focus()});
function setRes(t){const r=$('#d-res');if(!t){r.hidden=true;return}r.hidden=false;r.innerHTML='<i></i>'+esc(t)}
$('#d-form').addEventListener('submit',e=>{e.preventDefault();const q=$('#d-q').value.trim();if(!q){$('#d-err').textContent='Type a question first.';$('#d-q').setAttribute('aria-invalid','true');$('#d-q').focus();return}if(busy)return;$('#d-q').value='';ask(q)});
$('#d-q').addEventListener('input',()=>{$('#d-err').textContent='';$('#d-q').setAttribute('aria-invalid','false')});
$('#d-q').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#d-form').requestSubmit()}});
async function ask(q){
 busy=true;$('#d-send').disabled=true;clearInterval(camTimer);
 add(esc(q),'d-user');
 const bot=add('<span class="d-status"><i></i>Reading your question…</span>','d-bot');
 await wait(700);
 if(/\bevery\b|setiap|tiap (hari|minggu|bulan|senin)|daily|weekly|monthly|schedule|jadwal|cron|automat/i.test(q)){await schedule(q,bot);done();return}
 const it=INTENTS.find(i=>i.re.test(q));
 if(!it){bot.innerHTML='<p></p>';await typeInto(bot.firstChild,/change|berubah/i.test(q)?'"What changed" needs two satellite images from different dates, so it is not in this demo yet. Try one of the suggestions below.':'I cannot answer that one in this demo yet. I can tell you what is around a point, what you can reach on foot, the best spots for a new site, flood risk and live camera counts, and I can combine or compare areas.');bot.insertAdjacentHTML('beforeend',sugList([0,2,3],'Try one of these'));done();return}
 const out=/story/i.test(q)?'story':/pdf|report/i.test(q)?'pdf':/command|cctv|live/i.test(q)?'command':/dashboard/i.test(q)?'dashboard':/\bmap\b|peta/i.test(q)?'map':it.out;
 result.clearLayers();
 const res=SK[it.k](q);
 const uses=res.uses.map(k=>k==='upload'?D.upload&&check(D.uploadName,D.upload):check(LABEL[k],D[k])).filter(Boolean);
 bot.innerHTML=`<span class="d-status"><i></i>Planning the analysis…</span><div class="d-card"><h4>${SKILL[it.k]?`Skill <code class="d-op" style="margin:0 4px 0 0">${SKILL[it.k]}</code>`:''}Plan · ${esc(it.name)}${res.params?' · '+esc(res.params):''}</h4><div class="d-plan"></div></div>`;
 const plan=bot.querySelector('.d-plan');
 for(let i=0;i<res.steps.length;i++){const s=res.steps[i];const r=document.createElement('div');r.className='d-step';r.innerHTML=`<i>${i+1}</i><span>${esc(s[0])}<br>${s[1].map(o=>`<span class="d-op">${esc(o)}</span>`).join('')}</span>`;plan.appendChild(r);log.scrollTop=log.scrollHeight;await wait(320)}
 bot.querySelector('.d-status').lastChild.textContent='Checking the data…';let score=92;const lines=[['b-ok','OK','CRS: WGS84 (EPSG:4326)']];
 uses.forEach(u=>{const iss=[];if(u.swapped)iss.push(`${u.swapped} swapped lat/lon fixed`);if(u.dupes)iss.push(`${u.dupes} duplicates removed`);if(u.invalid)iss.push(`${u.invalid} invalid geometry repaired`);if(u.outside)iss.push(`${u.outside} outside the area excluded`);
  if(iss.length){score-=Math.min(12,(u.swapped+u.dupes+u.invalid+u.outside)*2);lines.push(['b-fix','Fixed',`${u.name}: ${iss.join(', ')}`])}else lines.push(['b-ok','OK',`${u.name}: ${u.total} features, no issues`])});
 (res.assume||[]).forEach(a=>{score-=a[1];lines.push(['b-note','Note','Assumption: '+a[0]])});
 if(res.uses.some(k=>['warehouses','customers','cctv','flood'].includes(k))){score-=8;lines.push(['b-note','Note','Uses dummy data, fine for testing'])}
 const lvl=score>=80?['High','b-ok']:score>=60?['Medium','b-note']:['Low','b-bad'];
 const acc=document.createElement('div');acc.className='d-card';acc.innerHTML='<h4>Accuracy check</h4>';bot.appendChild(acc);
 for(const l of lines){const r=document.createElement('div');r.className='d-step';r.style.gridTemplateColumns='minmax(0,1fr)';r.innerHTML=`<span><span class="d-badge ${l[0]}">${l[1]}</span>${esc(l[2])}</span>`;acc.appendChild(r);log.scrollTop=log.scrollHeight;await wait(220)}
 const cf=document.createElement('div');cf.className='d-conf';cf.innerHTML=`Confidence <span class="d-badge ${lvl[1]}">${lvl[0]} · ${Math.max(0,score)}/100</span>${esc(res.method)}`;acc.appendChild(cf);
 res.draw();res.title=it.name;setRes(it.name+(res.params?' · '+res.params:''));bot.querySelector('.d-status').remove();
 const p=document.createElement('p');bot.appendChild(p);await typeInto(p,SAY[it.k](res));
 const sw=document.createElement('div');sw.className='d-toggle';sw.setAttribute('aria-label','Show the result as');sw.innerHTML=[['map','Map'],['dashboard','Dashboard'],['pdf','PDF'],['command','Command center'],['story','Story map']].map(t=>`<button type="button" class="d-pill" data-t="${t[0]}" aria-pressed="${t[0]===out}">${t[1]}</button>`).join('');bot.appendChild(sw);
 const box=document.createElement('div');bot.appendChild(box);
 sw.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;sw.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));render(b.dataset.t,res,box)});
 render(out,res,box);bot.insertAdjacentHTML('beforeend',sugList([...(FOLLOW[it.k]||[]),0,2,4].filter((i,j,arr)=>SUGG[i]!==q&&arr.indexOf(i)===j).slice(0,2),'Ask next'));done();
}
async function schedule(q,bot){
 const it=INTENTS.find(i=>i.re.test(q.replace(/every|setiap|daily|weekly|monthly/ig,'')));
 const sk=it&&SKILL[it.k]?SKILL[it.k]:(it?it.k:'kpi_map_dashboard');
 const days=['monday','tuesday','wednesday','thursday','friday','saturday','sunday'],ids=['senin','selasa','rabu','kamis','jumat','sabtu','minggu'];
 let di=days.findIndex(x=>q.toLowerCase().includes(x));if(di<0)di=ids.findIndex(x=>q.toLowerCase().includes(x));
 const tm=q.match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|pagi|sore|malam)?/i);let hh=tm?+tm[1]:7,mm=tm&&tm[2]?+tm[2]:0;if(tm&&/pm|sore|malam/i.test(tm[3]||'')&&hh<12)hh+=12;
 const monthly=/month|bulan/i.test(q),daily=/daily|every day|every morning|setiap hari|tiap hari/i.test(q);
 const when=monthly?`1st of every month, ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`:daily||di<0&&!/week|minggu/i.test(q)?`Every day, ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`:`Every ${days[di<0?0:di][0].toUpperCase()+days[di<0?0:di].slice(1)}, ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
 const cron=monthly?`${mm} ${hh} 1 * *`:(daily||di<0&&!/week|minggu/i.test(q))?`${mm} ${hh} * * *`:`${mm} ${hh} * * ${(di<0?0:di)+1}`;
 const out=/slack/i.test(q)?'Post to Slack':/whatsapp|wa\b/i.test(q)?'Send WhatsApp':/dashboard/i.test(q)?'Refresh dashboard':'Email report';
 const nodes=[['Trigger',`Schedule · ${when}`],['Input','Connect · demo data sources'],['Skill',sk],['Check','Accuracy guard'],['Condition','If there is something new'],['Output',out]];
 bot.innerHTML=`<span class="d-status"><i></i>Building the workflow…</span><div class="d-card"><h4>Workflow · ${nodes.length} steps · cron <code class="d-op" style="margin:0">${cron}</code></h4><div class="d-plan"></div></div>`;
 const plan=bot.querySelector('.d-plan');
 for(let i=0;i<nodes.length;i++){const r=document.createElement('div');r.className='d-step';r.innerHTML=`<i>${i+1}</i><span><b style="font-weight:600">${nodes[i][0]}</b> · ${nodes[i][0]==='Skill'?`<span class="d-op">${esc(nodes[i][1])}</span>`:esc(nodes[i][1])}</span>`;plan.appendChild(r);log.scrollTop=log.scrollHeight;await wait(260)}
 bot.querySelector('.d-status').remove();
 const p=document.createElement('p');bot.appendChild(p);
 await typeInto(p,`Done. I set up a workflow that runs ${when.charAt(0).toLowerCase()+when.slice(1)} with the ${sk} skill, then ${out.toLowerCase()}. In this demo it is not actually scheduled. In the platform you could reply "run it now" to test it, or "make it daily" to change it.`);
 bot.insertAdjacentHTML('beforeend',sugList([1,3],'Ask next'));
}
function done(){busy=false;$('#d-send').disabled=false;log.scrollTop=log.scrollHeight}
function render(t,r,box){clearInterval(camTimer);
 if(t==='map'){box.innerHTML=`<p class="d-note">Drawn on the map${r.fc?`: ${r.fc.features.length} features`:''}. In the full platform you open it in GEO MAPID or export it to QGIS, ArcGIS or Excel.</p>`}
 if(t==='pdf'){const nums=r.kpis.slice(0,3);box.innerHTML=`<article class="d-pdf"><div class="d-pdf-h"><span>MAPID Platform · Sample data</span><span>8 Dec 2026</span></div><h5>${esc(r.title||'Analysis report')}</h5><div class="d-pdf-k">${nums.map(k=>`<div><span>${esc(k[0])}</span><b>${esc(typeof k[1]==='number'?fmt(k[1]):k[1])}</b></div>`).join('')}</div><p>${esc(r.method||'')}</p><p class="d-pdf-f">Page 1 of 2</p></article>`}
 if(t==='dashboard'){if(!r.kpis.length){box.innerHTML='<p class="d-note">This is live data. Switch to Command center.</p>';return}const mx=Math.max(1,...r.bars.map(b=>b[1]));
  box.innerHTML=`<div class="d-kpis">${r.kpis.map(k=>`<div class="d-kpi"><span>${esc(k[0])}</span><b>${esc(typeof k[1]==='number'?fmt(k[1]):k[1])}</b></div>`).join('')}</div>${r.bars.length?`<div class="d-bars">${r.bars.map(b=>`<div class="d-bar"><span>${esc(b[0])}</span><div><i style="width:${100*b[1]/mx}%"></i></div><em>${fmt(b[1])}</em></div>`).join('')}</div>`:''}`}
 if(t==='command'){ensureLayer('cctv');const cams=D.cctv.features.map(f=>({n:f.properties.name,b:f.properties.base,v:0,c:f.geometry.coordinates}));const camFc=()=>turf.featureCollection(cams.map(c=>turf.point(c.c,{name:c.n,v:c.v})));const mk=result.add(geo(camFc(),{point:f=>({radius:f.properties.v?6+f.properties.v/12:8,color:'#fff',weight:2,fillColor:f.properties.v>70?'#c62828':'#1e7a3c',fillOpacity:1}),tip:f=>f.properties.name}));
  const tick=()=>{let tot=0,al=0;cams.forEach((c,i)=>{c.v=Math.max(0,Math.round(c.b+(rnd()-.5)*30+Math.sin(Date.now()/4000+i)*12));tot+=c.v;const a=c.v>70;if(a)al++});mk.set(camFc());
   box.innerHTML=`<div class="d-kpis"><div class="d-kpi"><span>Vehicles per minute, all cameras</span><b>${tot}</b></div><div class="d-kpi"><span>Cameras over 70 / min</span><b>${al} <span class="d-badge ${al?'b-bad':'b-ok'}">${al?'Alert':'Normal'}</span></b></div></div><div class="d-cams">${cams.map(c=>`<div class="d-cam ${c.v>70?'al':''}">${esc(c.n)}<b>${c.v}</b><em>${c.v>70?'Alert, over 70':'vehicles / min'}</em></div>`).join('')}</div><p class="d-note">Simulated feed, updates every 2 seconds.</p>`};
  tick();if(!reduce)camTimer=setInterval(tick,2000)}
 if(t==='story'){let i=0;const st=r.story;const draw=()=>{const s=st[i];if(!s){box.innerHTML='';return}box.innerHTML=`<div class="d-story"><span class="d-note">Chapter ${i+1} of ${st.length}</span><h5>${esc(s[0])}</h5><p>${esc(s[1])}</p><div class="d-nav"><button type="button" ${i?'':'disabled'} data-a="-1">Previous</button><button type="button" class="pri" ${i<st.length-1?'':'disabled'} data-a="1">Next chapter</button></div></div>`;
   fitTo(s[2],40,800);
   box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{i+=+b.dataset.a;draw()})};draw()}
 log.scrollTop=log.scrollHeight}
$('#d-up').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{let g=JSON.parse(rd.result);if(g.type==='Feature')g=turf.featureCollection([g]);if(g.type!=='FeatureCollection')throw 0;D.upload=g;D.uploadName='Your upload: '+f.name.slice(0,30);if(over.upload){over.upload.remove();over.upload=null}layerUI();updSum();const c=check(D.uploadName,g);$('#d-upmsg').textContent=`Loaded ${g.features.length} features: ${c.swapped} swapped, ${c.dupes} duplicates, ${c.invalid} invalid, ${c.outside} outside the demo area.`}catch(_){$('#d-upmsg').textContent='That file is not valid GeoJSON. Use a FeatureCollection in WGS84.'}};rd.readAsText(f)});
Promise.all([Promise.resolve(window.__OSM__),ready]).then(([d])=>{OSM=d;G=d.graph;G.adj=G.nodes.map(()=>[]);G.edges.forEach(([a,b,l])=>{G.adj[a].push([b,l]);G.adj[b].push([a,l])});
 const [w,s,e,n]=d.bbox;fill();map.setMaxBounds([[w-.02,s-.01],[e+.02,n+.01]]);dummy();layerUI();setFocus(D.warehouses.features[0].geometry.coordinates);
 $('#d-hint').textContent='Demo area: central Helsinki · click the map to move the focus point';welcome();updSum();
 const q0=new URLSearchParams(location.search).get('ask');if(q0&&q0.length<300)window.mapidAsk(q0)})
 .catch(err=>{console.error(err);$('#d-hint').textContent='Could not load the map data.'});
}
