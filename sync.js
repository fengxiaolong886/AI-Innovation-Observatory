const original=archive.projects.slice(), batches=[]
const kinds={baseline:'首期推荐',daily:'每日发现',weekly:'每周精选',tracking:'追踪更新',monthly:'月度趋势',ideas:'灵感更新'}
function ingest(data){
 for(const [key,b] of Object.entries(data).sort(([a],[b])=>a.localeCompare(b))){
  if(!/^\d{4}-\d\d-\d\d-(baseline|daily|weekly|tracking|monthly|ideas)$/.test(key)||key!==b?.date+'-'+b?.kind||!b.pages||!Array.isArray(b.projects))continue
  b.ids=[]
  for(const v of b.projects){
   if(!Number.isSafeInteger(v?.id)||v.id<=0||!/^[-\w.]+\/[-\w.]+$/.test(v.repo))continue
   let p=archive.projects.find(x=>x.id===v.id)
   if(!p){p={id:v.id};archive.projects.unshift(p)}
   p.name=v.repo.split('/')[1];p.repo=v.repo;p.url='https://github.com/'+v.repo
   for(let k of ['cat','what','license','created','grade'])if(typeof v[k]==='string')p[k]=v[k]
   for(let k of ['stars','score','forks','stars7','stars30'])if(Number.isFinite(v[k]))p[k]=v[k]
   p.asof=b.date;b.ids.push(p.id)
  }
  batches.unshift(b)
 }
}
function updates(n,id){
 const items=batches.filter(b=>Array.isArray(b.pages[n])&&(!id||b.ids.includes(id)))
 return (n===1?items.slice(0,2):items).map(b=>'<section class="bulletin"><small>'+b.date+'　'+kinds[b.kind]+'</small>'+b.pages[n].filter(s=>typeof s==='string').map(block).join('')+(n===2?b.ids.map(id=>row(projects.find(x=>x.id===id))).join(''):'')+'</section>').join('')
}
function saved(id){try{return localStorage.getItem('obs-fav-'+id)==='1'}catch{return false}}
function favorites(){return archive.projects.filter(p=>saved(p.id))}
function fav(p){
 let active=saved(p.id)
 return '<button type="button" class="fav" data-id="'+p.id+'" aria-pressed="'+active+'" title="'+(active?'取消收藏 ':'收藏 ')+p.name+'">'+(active?'♥ 已收藏':'♡ 收藏')+'</button>'
}
function refreshFav(){
 document.querySelectorAll('.fav').forEach(el=>{
  let p=archive.projects.find(v=>v.id==el.dataset.id)
  if(p){let active=saved(p.id);el.setAttribute('aria-pressed',active);el.title=(active?'取消收藏 ':'收藏 ')+p.name;el.textContent=active?'♥ 已收藏':'♡ 收藏'}
 })
 document.querySelectorAll('.count').forEach(el=>el.textContent=favorites().length)
 if(location.hash==='#favorites')showSaved()
}
function showSaved(){
 let box=document.querySelector('#mine')
 if(box)box.innerHTML=favorites().map(row).join('')||'<p>还没有收藏。点击项目旁的「♡ 收藏」，就能在这里找到它。</p><a href="#database">浏览全部项目 ↗</a>'
}
document.addEventListener('click',e=>{
 let btn=e.target.closest('.fav')
 if(!btn)return
 let id=btn.dataset.id
 try{if(saved(id))localStorage.removeItem('obs-fav-'+id);else localStorage.setItem('obs-fav-'+id,'1')}
 catch{alert('浏览器禁止保存，请允许网站存储。');return}
 refreshFav()
})
window.addEventListener('storage',refreshFav)
async function boot(){
 if(location.protocol.startsWith('http')){
  try{
   const res=await fetch('./feed.json',{cache:'no-store',signal:AbortSignal.timeout(6500)})
   if(!res.ok)throw Error()
   ingest(await res.json())
  }catch{document.querySelector('footer').prepend('同步数据暂不可用，当前显示首期档案。 ')}
 }
 window.onhashchange=render;render()
}

