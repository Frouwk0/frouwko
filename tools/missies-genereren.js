const {chromium} = require('playwright'); const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1500,height:1300}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file:///home/user/repo/www/index.html#lang-nl');
const res=await p.evaluate(()=>{
 const DIRS=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
 const rng=seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const W=R=>{const r=R();return r<.2?4:r<.4?7:r<.7?5:6;};
 function openShape(R,targetL){let x=0,y=0,h=Math.floor(R()*8),pts=[[0,0]],L=0,first=true;
  while(L<targetL){const seg=Math.min(Math.max(6,targetL-L),7+R()*11);if(!first){const turn=[-2,-1,-1,0,1,1,2][Math.floor(R()*7)];h=(h+turn+8)%8;}first=false;
   const [dx,dy]=DIRS[h],n=Math.hypot(dx,dy);x+=dx/n*seg;y+=dy/n*seg;pts.push([x+(R()-.5)*1.6,y+(R()-.5)*1.6]);L+=seg;}
  const ws=pts.map((q,i)=>i<2?6:W(R));return {name:'M',width:5,ws,scale:1,open:true,pts:pts.map(([a,b])=>[Math.round(a*10)/10,Math.round(b*10)/10])};}
 function openOk(def){const T=Race.buildTrack(def);// check self-proximity on centerline samples
  const pts=[];for(let v=0;v<T.L;v+=1){const q=T.at(v);pts.push([q.x,q.y,q.hw,v]);}
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const need=pts[i][2]+pts[j][2]+2.5;if(pts[j][3]-pts[i][3]>need*2.2&&Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1])<need)return false;}
  return true;}
 function closedOk(def){const T=Race.buildTrack(def);if(T.L<40||T.L>230)return false;const pts=[];for(let v=0;v<T.L;v+=1){const q=T.at(v);pts.push([q.x,q.y,q.hw,v]);}
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const along=Math.min(pts[j][3]-pts[i][3],T.L-(pts[j][3]-pts[i][3])),need=pts[i][2]+pts[j][2]+2.5;if(along>need*2.2&&Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1])<need)return false;}return true;}
 function measure(def,lvl){const T=Race.buildTrack(def);const G=Race.newGame(0,[{name:'t',color:'#000',ai:lvl}]);G.custom=def;G.phase='place';
  let pl=null;for(let y=0;y<T.h&&!pl;y++)for(let x=0;x<T.w&&!pl;x++){if(Race.placeCar(G,T,x,y))pl=1;}
  if(!pl)return null;let k=0;for(;k<200&&G.phase==='race';k++)Race.applyMove(G,T,Race.aiMove(T,G));
  return G.phase==='over'?{moves:G.cars[0].fin,crashes:G.cars[0].crashes}:null;}
 function startCells(def){const T=Race.buildTrack(def);let n=0;for(let y=0;y<T.h;y++)for(let x=0;x<T.w;x++){const v=T.s[y*T.w+x];if(T.on[y*T.w+x]&&(T.open?v>=.3&&v<3.3:v>=T.L-3.5&&v<T.L-.5))n++;}return n;}
 function turnAt(T,v,win){const a=T.at(v-win),c=T.at(v+win);return Math.atan2(a.tx*c.ty-a.ty*c.tx,a.tx*c.tx+a.ty*c.ty);}
 function addFeat(def,type,sticker,R){const T=Race.buildTrack(def);let best=null,bv=type==='bank'?0:9;
  for(let v=10;v<T.L-10;v+=1){const tr=turnAt(T,v,4);if(type==='bank'?Math.abs(tr)>bv:Math.abs(tr)<bv){if(def.feat&&def.feat.some(f=>Math.abs((f.s0+f.s1)/2-v)<14))continue;bv=Math.abs(tr);best={v,tr};}}
  if(!best)return false;const half=type==='bank'?4:5;def.feat=(def.feat||[]).concat([{type,s0:Math.round((best.v-half)*10)/10,s1:Math.round((best.v+half)*10)/10,side:best.tr>0?1:-1,sticker:!!sticker}]);return true;}
 const out=[],seen={};
 for(let i=0;i<30;i++){
  const m=Math.round(5+55*Math.pow(i/29,1.25));const theme=i<8?'meadow':i<15?'desert':i<23?'snow':'city';
  const opp=i<3?1:Math.min(5,1+Math.floor(i/5)),level=i<6?1:i<16?2:3;
  let def=null,meas=null,R=rng(1000+i*7919);
  if(i===0){def={name:'M',width:6,open:true,scale:1,pts:[[0,0],[13,0],[13,10]]};meas=measure(def,3);}
  else for(let tries=0;tries<1400&&!def;tries++){
   const open=m<20||i%3===0||tries>=700; let d;
   if(open){d=openShape(R,Math.max(16,m*3.1));if(!openOk(d))continue;}
   else {d=R()<.6?Race.gridShape(R):Race.randomShape(R);if(!d)continue;d.name='M';
     const sc=(i%2===0)?.58+R()*.17:(R()<.5?1:.62+R()*.2); if(sc<1)d.pts=d.pts.map(([a,b])=>[Math.round(a*sc*10)/10,Math.round(b*sc*10)/10]);
     if(!closedOk(d))continue;}
   if(startCells(d)<(opp+1))continue;
   if(theme==='desert'&&i>=9&&!open){addFeat(d,'bank',!seen.bank,R);if(i>=12)addFeat(d,'bank',false,R);}
   if(theme==='snow'){addFeat(d,'ice',!seen.ice,R);if(i>=19)addFeat(d,'ice',false,R);}
   if(theme==='city'){addFeat(d,'ice',false,R);if(!open)addFeat(d,'bank',false,R);}
   let me=measure(d,3);if(!me||me.crashes>1)continue;
   if(!open){const laps=Math.max(i%2===0?2:1,Math.min(4,Math.round(m/me.moves)));if(laps>1){d.laps=laps;me=measure(d,3);if(!me||me.crashes>1)continue;}}
   if(Math.abs(me.moves-m)>Math.max(2,m*.25))continue;
   const easy=measure(d,1);if(!easy)continue;
   def=d;meas=me;}
  if(def&&def.feat)for(const f of def.feat)seen[f.type]=1;
  out.push({i,m,theme,opp,level,ok:!!def,meas,def});
 }
 return out;});
console.log(res.map(r=>`${r.i+1} ${r.theme} target ${r.m} got ${r.meas&&r.meas.moves} open:${r.def&&r.def.open} laps:${r.def&&r.def.laps||1} feat:${r.def&&r.def.feat?r.def.feat.map(f=>f.type).join('+'):''} opp ${r.opp} lvl ${r.level}`).join('\n'));
console.log(errs);
const M=res.map(r=>({def:r.def,opp:r.opp,level:r.level,theme:r.theme,notes:r.i>=5,tutorial:r.i===0}));
fs.writeFileSync('/home/user/repo/www/missions.js','/* Pencil Prix campagne: 30 missies (gegenereerd en proefgereden door de computer). */\nwindow.MISSIONS = '+JSON.stringify(M)+';\n');
await b.close();})();
