import { stats as cnStats, apt as cnApt, extra as cnExtra, grades, roman, slot, calculate, retire, ranks } from './engine.js'

export function mountCalculator(root, english) {
  let stats=cnStats, apt=cnApt, extra=cnExtra
  const $=id=>root.getElementById(id)
  const blank=()=>({...slot(),apt:Array(6).fill(4)})
  const newTree=()=>Array.from({length:7},blank)
  const key='umapyoi.customHorses'
  const values=[15,15,15,15,15],cnTerms=[stats,apt,extra]
  let tree=newTree(),pos=0,presets=[],timer,en=false,red,white,labels,rank=19,rate=80
  const t=(cn,english)=>en?english:cn
  const list=(a,fn)=>a.map(fn).join('')
  const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const options=(a,n,offset=0)=>list(a,(s,i)=>'<option value="'+(i+offset)+'" '+(i+offset===n?'selected':'')+'>'+s+'</option>')
  const row=cols=>'<tr>'+list(cols,s=>'<td>'+s+'</td>')+'</tr>'
  const table=(cols,rows)=>'<table><thead><tr>'+list(cols,s=>'<th>'+s+'</th>')+'</tr></thead><tbody>'+rows+'</tbody></table>'
  const pct=n=>n>0&&n<.0001?'＜0.01%':n<1&&n>.9999?'＞99.99%':+(n*100).toFixed(2)+'%'
  const range=(d,format=String)=>{const a=Object.keys(d);return a.length>1?format(a[0])+' ~ '+format(a.at(-1)):format(a[0])}
  const level=n=>'<span class="rank">'+ranks[n].replace(/§(.)[^§]+/g,(s,c)=>'<span class="c'+c+'">'+s.slice(2)+'</span>')+'</span><span class="raw">'+n+'</span>'
  const grade=n=>'<span class="rank c'+'795badc6'[n]+'">'+grades[n]+'</span>'
  const withWhite=()=>$('whiteOn').checked
  function message(s){clearTimeout(timer);$('msg').textContent=s;timer=setTimeout(()=>$('msg').textContent='',2600)}
  const integer=(v,min,max)=>Number.isInteger(v)&&v>=min&&v<=max
  function valid(x){
   return x&&typeof x.id==='string'&&x.id.length<=40&&integer(x.b,-1,4)&&integer(x.r,-1,9)&&integer(x.l,1,5)&&integer(x.k,1,x.r>=6?3:5)&&Array.isArray(x.apt)&&x.apt.length===6&&x.apt.every(v=>integer(v,0,7))&&Array.isArray(x.w)&&x.w.length===7&&x.w.every(v=>integer(v,0,5))
  }
  try{presets=JSON.parse(localStorage.getItem(key)||'[]').filter(valid)}catch{}
  function persist(){
   try{localStorage.setItem(key,JSON.stringify(presets));return true}
   catch{message(t('预设仅在本次打开时可用。','Presets are only available for this session.'));return false}
  }
  function save(){
   const x=tree[pos],id=x.id.trim()
   if(!id){$('name').focus();message(t('请填写预设名称。','Enter a preset name.'));return}
   let i=presets.findIndex(p=>p.id===id)
   if(i<0)i=presets.length
   else if(!confirm(t('更新「'+id+'」的'+(pos?'因子':'适性')+'？','Update '+(pos?'factors':'aptitudes')+' for '+id+'?')))return
   const old=presets[i]||blank()
   presets[i]=structuredClone(pos?{...old,id,b:x.b,l:x.l,r:x.r,k:x.k,w:pos>2||!withWhite()?old.w:x.w}:{...old,id,apt:x.apt})
   if(persist())message(t('已保存「'+id+'」','Saved '+id))
  }
  function showPresets(){
   $('saved').innerHTML=list(presets,(p,i)=>'<div class="line"><button data-use="'+i+'">'+safe(p.id)+'<br><small>'+(pos?factors(p):list(p.apt,(v,j)=>apt[j]+' '+grade(v)+' '))+'</small></button><button data-del="'+i+'">'+t('删除','Delete')+'</button></div>')||'<p>'+t('填写名称后，点击「保存预设」。','Enter a name and choose Save preset.')+'</p>'
   if(!$('presets').open)$('presets').showModal()
  }
  $('close').onclick=()=>$('presets').close()
  $('saved').onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.dataset.del!==undefined){
    const name=presets[b.dataset.del].id
    if(confirm(t('删除「'+name+'」？','Delete '+name+'?'))){presets.splice(+b.dataset.del,1);persist();showPresets()}
   }else{
    tree[pos]=structuredClone(presets[b.dataset.use])
    if(pos>2)tree[pos].w.fill(0)
    $('presets').close();render()
   }
  }
  function factors(x){
   const parts=[]
   if(x.b>=0)parts.push('<span class="blue">'+stats[x.b]+' '+roman[x.l]+'</span>')
   if(x.r>=0)parts.push('<span class="red">'+red[x.r]+' '+roman[x.k]+'</span>')
   return parts.join(' ')||(withWhite()&&x.w.some(Boolean)?t('白色因子','White factors'):t('未填因子','No factors'))
  }
  function treeView(){
   $('tree').innerHTML=list([[3,4,5,6],[1,2],[0]],a=>'<div class="group">'+list(a,i=>{
    const x=tree[i]
    return '<button class="node '+(pos===i?'active':'')+'" data-i="'+i+'" aria-pressed="'+(pos===i)+'"><strong>'+(x.id?safe(x.id):labels[i].replace(' · Grandparent','<span class="grand"> · Grandparent</span>'))+'</strong><small>'+(i?factors(x):t('基础适性','Base aptitudes'))+'</small></button>'
   })+'</div>')
   const conflict=[[0,1,2],[1,3,4],[2,5,6]].some(a=>{
    const names=a.map(i=>tree[i].id.trim()).filter(Boolean)
    return new Set(names).size<names.length
   })
   $('warn').textContent=conflict?t('存在同名角色。子代与双亲须使用不同角色 ID。','Duplicate names. Each child and its two parents need distinct character IDs.'):''
  }
  $('tree').onclick=e=>{const b=e.target.closest('button');if(b){pos=+b.dataset.i;render()}}
  function pair(x,key,lv,title,choices,max){
   return '<label class="'+(key==='b'?'blue':'red')+'">'+title+'<span class="inline"><select id="'+key+'">'+options([t('无','None'),...choices],x[key],-1)+'</select><select aria-label="'+title+t('等级',' level')+'" id="'+lv+'" '+(x[key]<0?'disabled':'')+'>'+options(roman.slice(1,max+1),x[lv],1)+'</select></span></label>'
  }
  function editor(){
   const x=tree[pos]
   const head='<div class="line"><h2>'+labels[pos]+'</h2><div class="inline"><button id="use">'+t('我的预设','Presets')+'</button><button class="link" id="save">'+t('保存预设','Save preset')+'</button></div></div>'
   const name='<label>'+t('名称（选填）','Name (optional)')+'<input maxlength="40" id="name" value="'+safe(x.id)+'" placeholder="'+labels[pos]+'"></label>'
   $('editor').innerHTML=head+'<div class="fields">'+name+(pos?'<button id="clear" style="justify-self:end;align-self:end">'+t('清空此位置','Clear slot')+'</button>':'')+'</div>'+
   (pos?'<div class="fields">'+pair(x,'b','l',t('蓝因子','Blue factor'),stats,5)+pair(x,'r','k',t('红因子','Red factor'),red,x.r>=6?3:5)+'</div>'+
   (pos<3&&withWhite()?'<h3>'+t('白色因子','White factors')+'</h3><div class="grid">'+list(white,(s,i)=>'<label>'+s+'<select id="w'+i+'">'+options([t('无','None'),...roman.slice(1)],x.w[i])+'</select></label>')+'</div>':''):
   '<div class="grid">'+list(apt,(s,i)=>'<label>'+s+'<select id="a'+i+'">'+options([...grades],x.apt[i])+'</select></label>')+'</div><p>'+t('按褪色马娘之魂的原始适性填写。','Use the original aptitudes of the Faded Umamusume Soul.')+'</p>')
   $('name').oninput=e=>{x.id=e.target.value;treeView();results()}
   $('save').onclick=save;$('use').onclick=showPresets
   if(pos){
    $('clear').onclick=()=>{tree[pos]=blank();render()}
    for(const k of ['b','r','l','k'])$(k).onchange=e=>{
     x[k]=+e.target.value
     if(x.r>=6)x.k=Math.min(x.k,3)
     $('l').disabled=x.b<0;$('k').disabled=x.r<0
     $('k').innerHTML=options(roman.slice(1,x.r>=6?4:6),x.k,1)
     treeView();results()
    }
    if(pos<3&&withWhite())white.forEach((_,i)=>$('w'+i).onchange=e=>{x.w[i]=+e.target.value;treeView();results()})
   }else apt.forEach((_,i)=>{
    const el=$('a'+i)
    el.className='c'+'795badc6'[x.apt[i]]
    el.onchange=()=>{x.apt[i]=+el.value;el.className='c'+'795badc6'[x.apt[i]];results()}
   })
  }
  
  
  function results(){
   const base=tree[0],{cost,current,caps,extras,points,levels}=calculate(tree,base,withWhite())
   const extraTitles=[...extra.slice(0,3),t('额外行动力','Extra Action Pt')]
   const details=[...caps,...extras].map((d,i)=>Object.keys(d).length>1?'<p class="note">'+(i<5?t(stats[i]+'上限','Max '+stats[i]):extraTitles[i-5])+' · '+Object.entries(d).map(([n,p])=>(i<5?level(n):n)+' ('+pct(p)+')').join(' / ')+'</p>':'').join('')
   $('output').innerHTML='<div class="line"><h2>'+t('五维','Stats')+'</h2><small>'+t('继承消耗　'+cost+' 神恩','Inheritance cost　'+cost+' Grace')+'</small></div>'+
   table(t(['属性','初始值','上限'],['Stat','Initial','Max']),list(stats,(s,i)=>row([s,level(current[i]),range(caps[i],level)])))+
   '<h3>'+t('适性','Aptitudes')+'</h3>'+table(t(['项目','原始','折算等级','继承后'],['Type','Base','Effective Lv.','Result']),list(apt,(s,i)=>row([s,grade(base.apt[i]),points[i]||'—',grade(levels[i])])))+
   '<div class="summary">'+list(extraTitles,(s,i)=>'<span><small>'+s+'</small>'+range(extras[i],n=>(i===3?'+':'')+n)+'</span>')+'</div>'+
   (details?'<details><summary>'+t('随机结果概率','Outcome probabilities')+'</summary>'+details+'</details>':'')
   const p=retire(values,levels,rate/100)
   stats.forEach((_,i)=>{$('bp'+i).textContent=pct(p.blue[i]);$('bt'+i).textContent=pct(values[i]>10?p.blue[i]/3:0)})
   $('red').innerHTML=table(t(['因子','抽中概率','Ⅲ 级概率'],['Factor','Chance','Lv. Ⅲ']),list(red,(s,i)=>p.red[i]?row([s,pct(p.red[i]),pct(rank>18?p.red[i]/3:0)]):''))
  }
  function render(){treeView();editor();results();$('msg').textContent=''}
  function rankOptions(n,min){
   return list(ranks,(s,i)=>i<min?'':'<option value="'+i+'" '+(n===i?'selected':'')+'>'+s.replace(/§./g,'')+' · '+i+'</option>')
  }
  function retirement(){
   $('estimate').innerHTML='<p>'+t('填写预计退役时的五维和评价。适性沿用继承结果。','Set the expected stats and rank at retirement. Aptitudes come from inheritance.')+'</p><h3 class="blue">'+t('蓝因子','Blue factors')+'</h3>'+
   table(t(['属性','退役值','抽中概率','Ⅲ 级概率'],['Stat','At retirement','Chance','Lv. Ⅲ']),list(stats,(s,i)=>row([s,'<select aria-label="'+s+'" id="v'+i+'">'+rankOptions(values[i],1)+'</select>','<span id="bp'+i+'"></span>','<span id="bt'+i+'"></span>'])))+
   '<h3 class="red">'+t('红因子','Red factors')+'</h3><div class="fields"><label>'+t('退役评价','Retirement rank')+'<select id="rank">'+rankOptions(rank,0)+'</select></label><label>'+t('适性池占比（%）','Aptitude chance (%)')+'<input id="rate" type="number" min="0" max="100" value="'+rate+'"></label></div><div id="red"></div>'+
   '<p class="note"><b>'+t('白色因子','White factors')+'</b>　'+t('退役时，七种白色属性因子和每个可继承的非固有技能分别抽取一次。不生成、Ⅰ 级、Ⅱ 级、Ⅲ 级的概率各为 25%。','At retirement, each of the seven white stat factors and each eligible non-unique skill rolls separately. No factor, Lv. Ⅰ, Lv. Ⅱ and Lv. Ⅲ each have a 25% chance.')+'</p>'+
   '<details><summary>'+t('概率怎么算？','How are chances calculated?')+'</summary><p class="note">'+t('蓝因子按五维占比抽取，该项至少为 B（11）才可能出 Ⅲ。红因子的适性池由 A 和 S 平分，两者都没有时取最高档。其余概率由四种额外属性平分。退役评价达到 UG-（19）才可能出红 Ⅲ。','Blue factors are weighted by stats. A stat needs B (11) for Lv. Ⅲ. A and S aptitudes share the aptitude pool equally. If none qualify, the highest grade qualifies. The four extra stats split the remaining chance. Lv. Ⅲ red factors require UG- (19) or higher.')+'</p><p class="note">'+t('Ⅲ 级概率已包含抽中该项的概率。相同面板重复登记不会重抽。','Lv. Ⅲ chances include the chance of drawing that factor. Registering the same soul with unchanged stats does not reroll it.')+'</p></details>'
   function bind(el,update){
    const paint=()=>el.className='c'+ranks[+el.value].split('§').at(-1)[0]
    paint();el.onchange=()=>{update(+el.value);paint();results()}
   }
   stats.forEach((_,i)=>bind($('v'+i),v=>values[i]=v))
   bind($('rank'),v=>rank=v)
   $('rate').oninput=e=>{if(e.target.value!==''&&e.target.validity.valid){rate=+e.target.value;results()}}
   $('rate').onblur=e=>e.target.value=rate
  }
  function rules(){
   $('rules').innerHTML='<h2>'+t('蓝 / 红因子规则速查','Blue and red factors at a glance')+'</h2><div class="guide"><div><h3 class="blue">'+t('蓝因子 · 五维','Blue factors · Stats')+'</h3>'+
   table(t(['来源','初始值增加','上限增加'],['Source','Initial gain','Max gain']),t(
   row(['亲代','等级 ÷ 2，向上取整','完整等级'])+row(['祖代','等级 ÷ 3，向下取整','等级 ÷ 2，向上取整']),
   row(['Parent','Half, rounded up','Full level'])+row(['Grandparent','One third, rounded down','Half, rounded up'])))+
   '<p>'+t('每枚单独取整后相加。例如速度 Ⅲ 在亲代提供初始值 +2、上限 +3，在祖代提供初始值 +1、上限 +2。上限最高为 MAX（39）。','Round each factor separately, then add. A Lv. Ⅲ Speed Factor gives +2 initial and +3 max from a parent, or +1 initial and +2 max from a grandparent. The cap is MAX (39).')+'</p></div><div><h3 class="red">'+t('红因子 · 适性与额外属性','Red factors · Aptitudes and extra stats')+'</h3>'+
   t('<p><b>适性</b>　亲代算全级，祖代算半级。同一项适性每达到一个门槛（1、4、7、10 级）就获得一步。A 以下每步升一档，A 升 S 需要三步。</p><p>例如中距离 Ⅲ（亲代）加两枚中距离 Ⅰ（祖代），合计 3 + 0.5 + 0.5 = 4 级，可以从 C 升到 A。</p>',
   '<p><b>Aptitudes</b>　Count full levels from parents and half levels from grandparents. Each threshold reached (1, 4, 7, 10) grants one step. Each grade below A costs one step. A to S costs three.</p><p>For Medium, a parent at Ⅲ and two grandparents at Ⅰ give 3 + 0.5 + 0.5 = 4 levels, enough to go from C to A.</p>')+
   '<p><b>'+t('额外属性','Extra stats')+'</b>　'+t('以体质为例，每枚因子的加成如下。','Each factor adds the following amounts to Physique.')+'</p>'+
   table(t(['等级','亲代加成（概率）','祖代加成'],['Level','Parent bonus (chance)','Grandparent']),
   row(['Ⅰ','+1','+0'])+row(['Ⅱ','+1 (34%)<br>+2 (66%)','+1'])+row(['Ⅲ','+1 (0.01%)<br>+2 (1.98%)<br>+3 (98.01%)','+1']))+
   '<p>'+t('体质最多为 5。悟性和记忆力也按上表计算。行动力的加成乘以 100，例如表中的 +2 就是 +200 行动力。','Physique caps at 5. Talent and Memory use the same bonuses. Multiply the bonus by 100 for Action Pt, so +2 gives +200 Action Pt.')+'</p></div></div>'+
   (withWhite()?'<p class="note">'+t('白色因子只计亲代。五维每级有 50% 概率使上限 +1。高效学习和行动规划每级按「因子等级 × 20%」独立判定。区间表示最小值 ~ 最大值。','Only parents contribute white factors. Each stat level has a 50% chance to add 1 to its cap. Effective Learning and Action Planning roll once per level at factor level × 20%. Ranges show minimum ~ maximum.')+'</p>':'')
  }
  function language(english){
   en=english
   root.host.lang=en?'en':'zh-CN'
   $('cn').setAttribute('aria-pressed',!en);$('en').setAttribute('aria-pressed',en)
   ;[stats,apt,extra]=en?[['Speed','Stamina','Power','Guts','Wit'],['Turf','Dirt','Sprint','Mile','Medium','Long'],['Physique','Talent','Memory','Action Pt']]:cnTerms
   red=apt.concat(extra)
   white=stats.map(s=>s+t('的经验',' Experiences')).concat(t(['高效学习','行动规划'],['Effective Learning','Action Planning']))
   labels=t(['子代','亲代 A','亲代 B','祖代 A1','祖代 A2','祖代 B1','祖代 B2'],['Child','Parent A','Parent B','A1 · Grandparent','A2 · Grandparent','B1 · Grandparent','B2 · Grandparent'])
   const copy={whiteLabel:['白色因子','White factors'],reset:['重置','Reset'],pedigree:['血统树','Pedigree'],tip:['选择位置填写因子或适性','Select a slot to edit'],birth:['新马预览','New Soul Preview'],ret:['退役推测','Retirement'],presetTitle:['我的预设','Presets'],close:['关闭','Close']}
   for(const [id,pair] of Object.entries(copy))$(id).textContent=t(...pair)
  
   retirement();rules();render()
  }
  $('en').onclick=()=>language(true);$('cn').onclick=()=>language(false)
  $('whiteOn').onchange=()=>{rules();render()}
  for(const id of ['birth','ret'])$(id).onclick=()=>{
   $('birth').setAttribute('aria-pressed',id==='birth')
   $('ret').setAttribute('aria-pressed',id==='ret')
   $('output').hidden=id==='ret';$('estimate').hidden=id==='birth'
  }
  $('reset').onclick=()=>{
   if(!confirm(t('重置本次计算？已存的预设会保留。','Reset the calculator and keep your presets?')))return
   tree=newTree();pos=0;rank=19;rate=80;values.fill(15);$('whiteOn').checked=false
   $('birth').click();language(en)
  }
  language(english)
  return { language, dispose() { clearTimeout(timer); root.replaceChildren() } }
}
