const stats=['速度','耐力','力量','毅力','智力'], apt=['草地','砂地','短距离','一里','中距离','长距离'],extra=['体质','悟性','记忆力','行动力']
const grades='GFEDCBAS',roman=['','Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ']
const slot=(id='',b=-1,l=1,r=-1,k=1)=>({id,b,l,r,k,w:Array(7).fill(0)})
// Independent Bernoulli contributions, indexed by total bonus
function roll(p,q){
 const out=Array(p.length+1).fill(0)
 p.forEach((v,i)=>{out[i]+=v*(1-q);out[i+1]+=v*q})
 return out
}
function distribution(p,base,limit=Infinity,unit=1){
 const d={}
 p.forEach((v,i)=>{if(v>0){let k=Math.min(limit,base+i*unit);d[k]=(d[k]||0)+v}})
 return d
}
function calculate(tree,base,includeWhite=false){
 const filled=x=>x.id||x.b>=0||x.r>=0||(includeWhite&&x.w.some(Boolean))
 const current=stats.map(()=>1),cap=stats.map(()=>18),points=apt.map(()=>0)
 const bonus=extra.map(()=>[1]),random=stats.map(()=>[1])
 let cost=tree.slice(1).some(filled)?8:0
 tree.forEach(({id,b,l,r,k,w},i)=>{
  if(!i||!filled(tree[i]))return
  const gp=i>2
  if(b>=0){
   current[b]+=gp?Math.floor(l/3):Math.ceil(l/2)
   cap[b]+=gp?Math.ceil(l/2):l
   if(!gp)cost+=2*l
  }
  if(r>=0){
   if(!gp)cost+=k*(r<6?2:8)
   if(r<6)points[r]+=gp?k/2:k
   else{
    const n=r-6
    for(let j=0;j<(gp?Math.floor(k/2):k);j++)
     bonus[n]=roll(bonus[n],gp||!j?1:k*.33)
   }
  }
  if(includeWhite&&!gp)w.forEach((level,n)=>{
   for(let j=0;j<level;j++){
    if(n<5)random[n]=roll(random[n],.5)
    else{const t=n===5?1:3;bonus[t]=roll(bonus[t],level*.2)}
   }
  })
 })
 const caps=cap.map((v,i)=>distribution(random[i],v,39))
 const levels=points.map((v,i)=>{
  const steps=[1,4,7,10].filter(t=>v>=t).length,a=base.apt[i]
  return a>=7||a+steps>=9?7:Math.min(6,a+steps)
 })
 const extras=bonus.map((p,i)=>distribution(p,[2,6,5,0][i],i===0?5:Infinity,i===3?100:1))
 return {cost,current,caps,extras,points,levels}
}
function retire(values,levels,rate){
 const sum=values.reduce((a,b)=>a+b,0),threshold=Math.min(6,Math.max(...levels))
 const pool=levels.filter(v=>v>=threshold).length
 return {blue:values.map(v=>v/sum),red:levels.map(v=>v>=threshold?rate/pool:0).concat(extra.map(()=>(1-rate)/4))}
}



// umastatus.level.0 through 39
const ranks=["§7G-","§7G","§7G+","§5F","§5F+","§dE","§dE+","§bD","§bD+","§aC","§aC+","§4B","§4B+","§cA","§cA+","§eS","§eS+","§eSS","§eSS+","§9U§7G-","§9U§7G","§9U§7G+","§9U§5F-","§9U§5F","§9U§5F+","§9U§dE","§9U§dE+","§9U§bD","§9U§bD+","§9U§aC","§9U§aC+","§9U§4B","§9U§4B+","§9U§cA","§9U§cA+","§9U§eS","§9U§eS+","§9U§eSS","§9U§eSS+","§eMAX"]

export { stats, apt, extra, grades, roman, slot, calculate, retire, ranks }
