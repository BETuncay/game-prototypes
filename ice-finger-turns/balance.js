const fs=require('fs');const src=fs.readFileSync(__dirname+'/index.html','utf8').split('/*LOGIC*/')[1].split('/*END*/')[0];
const run=new Function(src+`
 const args=arguments[0];const {level,n,samples}=args;const res={win:0,dead:0,time:0,turns:0,share:0,best:0,hearts:0,cuts:0,open:0,t:0};
 for(let g=0;g<n;g++){let s=newGame(level,g*7919+13);
  while(!s.over){let best=null,bv=-1e9;
   for(let k=0;k<samples;k++){const c=clone(s);let d=Math.random()*6|0,len=1+Math.random()*16|0;const turn=Math.random()<.5?1:5;
     for(let z=0;z<len;z++){const o=[d,(d+turn)%6,(d+6-turn)%6].map(e=>go(c.crab,e)).filter(j=>j>=0&&cost(c,j)>=0);
       if(!o.length){d=Math.random()*6|0;continue}const j=o[Math.random()<.55?0:Math.random()*o.length|0];step(c,j);d=[0,1,2,3,4,5].find(e=>go(j,(e+3)%6)>=0&&go(j,(e+3)%6)!==undefined&&NB[j].includes(go(j,e)))===undefined?d:(Math.random()<.4?(d+turn)%6:d)}
     const f=clone(c);foesMove(f);iceFalls(f);
     const v=share(f)*88+f.caught*2.5-(s.hearts-f.hearts)*25+(f.line.length?f.line.length*.35:0)+Math.random()*.1;
     if(v>bv){bv=v;best=c}}
   s=best;foesMove(s);res.cuts+=s.cut;iceFalls(s);if(s.line.length>1)res.open++;finish(s);res.t++}
  res[s.over]++;res.turns+=s.turn;res.share+=share(s);res.best=Math.max(res.best,s.best);res.hearts+=s.hearts}
 return {...res,turns:res.turns/n,share:+(res.share/n).toFixed(2),hearts:res.hearts/n}`);
for(const level of[1])for(const samples of[1,6,25,100,400])console.log('board',level,'thinking',samples,JSON.stringify(run({level,n:samples>100?20:50,samples})));
