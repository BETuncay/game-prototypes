const src=require('fs').readFileSync(__dirname+'/index.html','utf8').split('/*LOGIC*/')[1].split('/*END*/')[0];
new Function(src+`
const T={classic:{},run:{run:1},ram:{ram:1},loot:{loot:1},win:{win:1},'run+ram+loot':{run:1,ram:1,loot:1},all:{run:1,ram:1,loot:1,win:1}};
for(const[k,opt]of Object.entries(T)){const R=[],W=[0,0,0];let cut=0,starve=0,cap=0,mop=[],drag=0,ms=0;
 for(let g=0;g<60;g++){const s=newGame(g*977+5,opt);let lead=0;
  while(!s.over&&s.round<150){const q=performance.now();for(const _ of ai(s));ms=Math.max(ms,performance.now()-q);
   if(!lead&&[0,1,2].some(w=>count(s,w)>=land(s)*.6))lead=s.round;endTurn(s);
   for(const e of s.ev){if(e[0]==='cut'&&e[3])cut++;if(e[0]==='starve')starve++;if(e[0]==='loot')cap++}s.ev=[];
   const alive=[0,1,2].filter(w=>regions(s,w).some(r=>r.length>1));if(s.over==='lost'&&!alive.includes(0)&&alive.length>1){s.over='';beginTurn(s)}}
  if(s.round>=150)drag++;R.push(s.round);if(lead)mop.push(s.round-lead);const c=[0,1,2].map(w=>count(s,w));W[c.indexOf(Math.max(...c))]++}
 R.sort((a,b)=>a-b);mop.sort((a,b)=>a-b);
 console.log(k.padEnd(13),'median rounds',R[30],'p90',R[54],'stuck',drag,'| rounds after 60%:',mop[mop.length>>1],'| wins',W.join('/'),'| per game: cuts',(cut/60).toFixed(1),'starved',(starve/60).toFixed(1),'capitals',(cap/60).toFixed(1),'ms',ms|0)}`)();
