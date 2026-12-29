const fs=require('fs');const src=fs.existsSync(__dirname+'/logic.js')?fs.readFileSync(__dirname+'/logic.js','utf8'):fs.readFileSync(__dirname+'/index.html','utf8').split('/*LOGIC*/')[1].split('/*END*/')[0];
new Function('G','OPT',src+`
const st={},by={};let ms=0,ring=0,ringN=0;
for(let g=0;g<G;g++){const s=newRun(g*977+5,OPT);const ks=Object.keys(PERK);
 while(1){const S=st[s.stage]||(st[s.stage]={runs:0,clear:0,lost:0,slow:0,rounds:[],land:[],goal:[],start:[]});if(s.round===s.from){S.runs++;S.land.push(land(s));S.goal.push(s.goal);S.start.push(count(s,0))}
  const q=performance.now();const w=s.who;const B=w?(by[s.ch[w]]||(by[s.ch[w]]={turns:0,land:0,farms:0,towers:0,units:0,starved:0})):0;
  if(w?!OPT.easy:OPT.me)finish(ai(s,{n:12,deep:2,ms:1e9}));else finish(play(s,w?CH[s.ch[w]]:CH.slicer));ms=Math.max(ms,performance.now()-q);
  if(w){B.turns++;B.land+=count(s,w);s.own.forEach((o,i)=>{if(o===w){if(s.ob[i]==='farm')B.farms++;if(s.ob[i]==='tower'||s.ob[i]==='fort')B.towers++;if(s.un[i])B.units++}})}
  endTurn(s);for(const e of s.ev){if(e[0]==='ring'){ring++;ringN+=e[3]}if(e[0]==='starve'&&e[2])by[s.ch[e[2]]]&&(by[s.ch[e[2]]].starved+=e[1].length)}s.ev=[];
  if(s.over==='lost'){S.lost++;break}
  if(s.over){S.clear++;S.rounds.push(s.round-s.from);if(s.over==='won')break;const k=ks[g*7+s.stage*3]||ks[(g+s.stage*3)%ks.length];s.perk[k]=1;nextStage(s);continue}
  if(s.round-s.from>70){S.slow++;break}}}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
for(const k in st){const S=st[k];console.log('stage',k,'reached',S.runs,'cleared',S.clear,'lost',S.lost,'too slow',S.slow,'| median rounds',med(S.rounds),'land',med(S.land),'you start with',med(S.start),'goal',med(S.goal))}
for(const k in by){const b=by[k];console.log(k.padEnd(8),'land',(b.land/b.turns).toFixed(1),'farms',(b.farms/b.turns).toFixed(1),'towers',(b.towers/b.turns).toFixed(1),'units',(b.units/b.turns).toFixed(1),'starved/100 turns',(b.starved/b.turns*100).toFixed(0))}
console.log('encirclings per run',(ring/G).toFixed(1),'hexes each',(ringN/ring).toFixed(1),'| slowest turn ms',ms|0)`)(+process.argv[2]||40,{easy:process.argv[3]==='easy',me:process.argv[4]==='smart'});
