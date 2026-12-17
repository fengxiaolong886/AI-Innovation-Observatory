const {projects,ideas,pages,titles,date}=archive, list=original.filter(x=>x.grade)
const keys=['home','daily','weekly','database','architecture','trends','ideas','favorites'], labels=['总览','每日发现','每周精选','全部项目','架构研究','技术趋势','灵感库','我的项目库']
const main=document.querySelector('main'), nav=document.querySelector('nav')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function inline(s){return esc(s).replace(/\[([^\]]+)\]\((https:\/\/github.com\/[\w./-]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1 ↗</a>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}
function linked(s){
 return inline(s).replace(/<a href="([^"]+)"[^>]*>.*?<\/a>/g,(a,u)=>{
 let p=projects.find(v=>v.url.toLowerCase()===u.toLowerCase())
 return p?a+' '+fav(p):a
 })
}
function block(s){
 if(s.startsWith('|'))return '<div class="scroll"><table>'+s.split('\n').filter((_,i)=>i!==1).map(r=>'<tr><td>'+r.slice(1,-1).split('|').map(linked).join('</td><td>')+'</td></tr>').join('')+'</table></div>'
 if(s.includes(' → '))return '<div class="flow">'+s.split(' → ').map(t=>'<span>'+esc(t)+'</span>').join(' → ')+'</div>'
 let tag=s.startsWith('### ')?'h3':s.startsWith('## ')?'h2':'p'
 return '<'+tag+'>'+linked(s.replace(/^#+ /,''))+'</'+tag+'>'
}
function landscape(){
 let paths='',dots=''
 for(let i=0;i<54;i++){
 let line=''
 for(let j=0;j<=165;j++){
 let x=j*4,t=i/53,y=177+t*142-(112+30*Math.sin(t*6))*Math.exp(-((x-325-175*t)**2)/15200)-62*Math.exp(-((x-615+92*t)**2)/5600)-45*Math.exp(-((x-120-72*t)**2)/6500)+8*Math.sin(x/26+t*9)
 line+=(j?'L':'M')+x+','+y.toFixed(1)
 if(i%6===0&&j%4===0)dots+='<circle cx="'+x+'" cy="'+y+'" r="1.15"/>'
 }
 paths+='<path d="'+line+'" opacity="'+(.48+i/53*.51)+'"/>'
 }
 return '<svg class="mount" viewBox="0 0 660 270" aria-hidden="true"><circle cx="481" cy="99" r="70" fill="#ff9951"/><g stroke="#087b70" stroke-width="1.15" fill="none">'+paths+'</g><g fill="#075f59">'+dots+'</g></svg>'
}
const art=['M6 9h24v18H6z M10 14l4 4-4 4m8 0h6','M6 16v5m6-11v16m6-21v26m6-19v12m6-9v6','M5 8h26v20H5z M15 13l8 5-8 5z','M7 5h17v12M7 5v25h11M11 11h9m-9 5h5M26 26l5 5 M27 22a5 5 0 1 1-10 0 5 5 0 1 1 10 0','M13 10a5 5 0 1 1 10 0v7a5 5 0 1 1-10 0zM8 17a10 10 0 0 0 20 0m-10 10v5']
function row(x){
 let i=Math.max(0,list.indexOf(x))
 return '<div class="line"><a class="row" href="#p/'+x.id+'"><svg viewBox="0 0 36 36" style="background:'+['#ddf4ea','#efeaff','#ffebd8','#deeffd','#f8e6ec'][i%5]+'"><path d="'+art[i%5]+'"/></svg><div><strong>'+x.name+'</strong><small>'+esc(x.cat||'候选')+'</small><p>'+esc(x.what||x.reason||x.repo)+'</p></div><em>☆ '+(x.stars??'未知').toLocaleString()+'</em><b>'+esc(x.grade||'待评')+' '+(x.score??'')+'</b></a>'+fav(x)+'</div>'
}
function home(){return '<section class="hero">'+landscape()+'<div class="copy"><small>更新于 '+(batches[0]?.date||date).replaceAll('-',' / ')+'</small><h1>全球 AI 创意项目观察</h1><p>从开源项目里，找到下一个值得亲手做的创意。</p><a class="btn" href="#database">浏览全部项目　↗</a> <a class="plain" href="#weekly">阅读本周精选</a></div></section>'+
 updates(1)+'<div class="columns"><section><div class="heading"><h2>本周值得尝试</h2><a href="#weekly">深入分析 ↗</a></div>'+list.slice(0,5).map(row).join('')+'</section><aside><div class="stats">'+['候选项目','首期跟踪','研究方向'].map((v,i)=>'<a href="#'+(i?'database':'daily')+'"><strong>'+[projects.length,list.length,new Set(list.map(x=>x.cat)).size][i]+'</strong>'+v+'</a>').join('')+'</div><h2>灵感速记</h2>'+ideas.map((x,i)=>'<a class="note" href="#ideas/'+i+'">'+x[0]+'<small>'+x[1]+' ↗</small></a>').join('')+'<a class="trend" href="#trends"><b>本周趋势 ↗</b><p>从音符到动画时间轴，模型输出越来越容易逐步检查。哪些场景值得复用？</p></a></aside></div><details><summary>首期概览与分类</summary>'+pages[0].slice(2).map(block).join('')+list.map(x=>x.cat).filter((x,i,a)=>a.indexOf(x)===i).join(' / ')+'</details>'}
function notes(id){
 let states=['待考虑','感兴趣','待验证','准备开发','开发中','已完成','暂不考虑']
 return '<fieldset data-key="obs-'+id+'"><legend>个人记录 · 仅保存在当前浏览器</legend><select aria-label="状态">'+states.map(x=>'<option>'+x+'</option>').join('')+'</select><textarea aria-label="评价与备注" placeholder="评价与备注"></textarea><small></small></fieldset>'
}
function render(){
 let [k,id]=location.hash.slice(1).split('/'),i=keys.indexOf(k),x=projects.find(p=>p.id==id)
 if(i<0)i=x?3:0
 nav.innerHTML=labels.map((l,j)=>'<a class="'+(i===j?'on':'')+'" href="#'+keys[j]+'">'+l+(j===7?' <span class="count">'+favorites().length+'</span>':'')+'</a>').join('')
 nav.querySelector('.on')?.scrollIntoView({block:'nearest',inline:'nearest'})
 let s='<article><h1>'+titles[i]+'</h1>'
 if(!i)s=home()
 else if(i===7)s='<article><h1>我的项目库</h1><p>只显示你收藏的项目。收藏和备注保存在此浏览器，取消收藏会保留备注。</p><div id="mine"></div>'
 else if(k==='p'&&x){
 let j=list.indexOf(x)
 s='<article><a href="#database">‹ 全部项目</a><h1>'+x.name+' '+fav(x)+'</h1><a href="'+x.url+'">'+x.repo+' ↗</a><p>'+esc(x.what||x.reason||x.repo)+'</p>'+block([x.asof||date,(x.stars??'未知')+' Star',(x.forks??'未知')+' Fork',x.license||'许可待核','7 天增量 '+(x.stars7??'未知'),'30 天增量 '+(x.stars30??'未知')].map(esc).join(' · '))+notes(id)+updates(4,x.id)+(j>=0?block(x.flow)+block(x.why)+(x.path?pages[2].slice(5+j*6,8+j*6).map(block).join(''):'')+pages[3].slice(9+j*3,12+j*3).map(block).join(''):'')
 }else if(i===3)s='<article><h1>全部项目</h1><a href="#favorites">♥ 我的项目库　<span class="count">'+favorites().length+'</span></a><input type="search" aria-label="搜索项目" placeholder="搜索项目、技术或领域"><div id="results">'+projects.map(row).join('')+'</div>'+updates(4)+pages[i].map(block).join('')
 else if(i===6)s+=updates(7)+pages[6].map((v,j)=>v.startsWith('**个人记录')?notes('idea'+(j-6)/5):'<div id="idea'+(j-2)/5+'">'+block(v)+'</div>').join('')
 else s+=updates(i+1)+pages[i].map(block).join('')
 main.innerHTML=s+(i?'</article>':'')
 showSaved()
 let input=main.querySelector('input')
 if(input)input.oninput=()=>{main.querySelector('#results').innerHTML=projects.filter(p=>JSON.stringify(p).toLowerCase().includes(input.value.toLowerCase().trim())).map(row).join('')||'没有匹配的项目'}
 main.querySelectorAll('fieldset').forEach(f=>{
 let [a,b,c]=f.querySelectorAll('select,textarea,small'),key=f.dataset.key
 try{let val=JSON.parse(localStorage.getItem(key));if(val)[a.value,b.value]=val}catch{c.textContent='无法读取浏览器记录'}
 f.oninput=()=>{try{localStorage.setItem(key,JSON.stringify([a.value,b.value]));c.textContent='已保存'}catch{c.textContent='保存失败，请检查浏览器权限'}}
 })
 scrollTo(0,0)
 if(i===6&&id)document.getElementById('idea'+id)?.scrollIntoView()
}
boot()


