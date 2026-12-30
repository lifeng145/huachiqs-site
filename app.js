const $=s=>document.querySelector(s)
const arrow='<svg><use href="#arrow"/></svg>'
const slides=[
 ['forest','让养宠生活','更轻松','华驰千盛，专注于宠物诊疗与宠物大健康','探索产品','products.html'],
 ['science','用科学探索','自然的力量','从天然植物成分到前沿生物技术','科研创新','science.html'],
 ['lab','走进','华驰千盛','遵循自然之道，敬畏生命之力','了解我们','about.html']
]
let current=0
function show(i){
 current=(i+slides.length)%slides.length
 const [pic,a,b,c,d,url]=slides[current]
 const photo=$('.photo')
 photo.className='photo '+pic
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 photo.animate([{opacity:.45,scale:'1.04'},{opacity:1,scale:'1'}],{duration:850,easing:'cubic-bezier(.2,.7,.2,1)'})
 $('#copy').animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:550,easing:'ease-out'})
 }
 $('#copy').innerHTML='<h1>'+a+'<br><span>'+b+'<svg viewBox="0 0 210 20" preserveAspectRatio="none"><path fill="#b8e64a" stroke="none" d="M1 16Q80 -7 197 5Q224 11 194 11Q102 7 5 20Z"/></svg></span></h1><p>'+c+'</p><a class="pill" href="'+url+'">'+d+arrow+'</a>'
 $('#num').textContent='0'+(current+1)
 $('.track i').style.width=(current+1)*100/3+'%'
}
if($("#home")){
show(0)
$('#prev').onclick=()=>show(current-1)
$('#next').onclick=()=>show(current+1)
}
const series=[
 ['宠物抗病毒','cat','喵灵清、贝特赛特·眼鼻滴液、幼猫免疫保护剂。'],
 ['宠物抗过敏','test','宠敏盾犬猫常见过敏原检测、小棕瓶、定制小鲜粮。'],
 ['功能性保健品','care','涵盖眼部护理、消化、情绪、肝脏、泌尿、关节与血糖健康等方向。'],
 ['宠物食品','food','八福喵 92# 元气营养条、八福喵 98# 高能主食／零食罐。']
]
function menu(open){
 $('header').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
 $('#menu').textContent=open?'×':'☰'
}
$('#menu').onclick=()=>menu(!$('header').classList.contains('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)})

const routes=[...document.querySelectorAll('#nav a')]
const pageIndex=routes.findIndex(link=>link.hasAttribute('aria-current'))
if(pageIndex===0){
 const legacy={'#science':3,'#about':2,'#contact':5,'#products':1,'#academy':4}
 if(legacy[location.hash])location.replace(routes[legacy[location.hash]].href)
}
function movePage(step){
 const route=routes[pageIndex+step]
 if(route&&!document.querySelector('dialog[open],header.open'))location.assign(route.href)
}
window.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.repeat||event.target.closest('input,select,textarea,dialog,[contenteditable]'))return
 if(event.key==='ArrowLeft')movePage(-1)
 if(event.key==='ArrowRight')movePage(1)
})
let start
document.addEventListener('touchstart',e=>{
 const t=e.touches[0]
 start=e.touches.length===1&&t.clientX>26&&t.clientX<innerWidth-26&&!e.target.closest('dialog,header,button,input,select,textarea')?[t.clientX,t.clientY]:null
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1]
 start=null
 if(Math.abs(dx)>75&&Math.abs(dx)>2.2*Math.abs(dy))movePage(dx<0?1:-1)
},{passive:true})
document.addEventListener('touchcancel',()=>{start=null})
try{
 const last=sessionStorage.getItem('hcPage')
 sessionStorage.setItem('hcPage',pageIndex)
 if(last!==null&&+last!==pageIndex&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('main').animate([{transform:'translateX('+(+last<pageIndex?1:-1)*45+'px)',opacity:.65},{transform:'none',opacity:1}],{duration:260,easing:'ease-out'})
 }
}catch{}
if($('#catalog')){
 const groups=[
 [['喵灵清',6,515,484,135,190],['贝特赛特 · 眼鼻滴液',8,176,296,125,137],['幼猫免疫保护剂',10,155,484,85,190]],
 [['宠敏盾 · 犬猫过敏原检测',12,302,300,175,134],['小森瓶',14,482,302,126,131],['定制小鲜粮',16,345,487,135,190]],
 [['优倍润 · 舒眼液',20,48,296,127,137],['犬猫消化促进剂',22,74,484,80,190],['猫用情绪舒缓剂',24,244,484,80,190],['犬猫肝脏保护剂',26,418,484,97,190],['优泌畅 · 泌尿系统营养剂',28,650,484,166,196],['犬猫关节保护剂',30,327,484,89,190],['空唐 · 犬猫血糖健康营养片',32,610,330,160,103]],
 [['掉毛拜拜',34,81,724,173,274],['健康吨吨',34,257,724,172,274],['营养满满',34,430,724,171,274],['肠胃乖乖',34,602,724,175,274],
 ...['羊奶浓汤罐','聚能 PRO 罐','奶泥 FUFU 罐','鲜鸡 GUGU 罐','多肉 MAX 罐'].map((n,i)=>[n,36,90+i*137,1040,125,101])]]
 groups.forEach((group,i)=>{
  const label=series[i][0]
  $('.tabs').insertAdjacentHTML('beforeend','<a href="#group'+i+'">'+label+'</a>')
  const section=document.createElement('section')
  section.id='group'+i
  section.innerHTML='<h2>'+label+'系列</h2><div class="items"></div>'
  for(const [name,p,x,y,w,h] of group){
   const a=document.createElement('div')
   a.className='product'
   const heading=p===34?'八福喵 92# 全价主食营养条':p===36?'八福喵 98# 高能'+(x===90?'零食罐':'主食罐'):''
   const scale=100/Math.max(w,h)
   a.innerHTML='<div class="pack"><span style="width:'+w*scale+'%;height:'+h*scale+'%"><img alt="" src="assets/'+(p===16?'fresh':'range')+'.webp" style="width:'+(p===16?510:850)*100/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"></span></div><strong>'+(heading?heading+'<br>':'')+name+'</strong>'
   section.lastElementChild.append(a)
  }
  $('#catalog').append(section)
 })
 if(/^#group[0-3]$/.test(location.hash))$(location.hash).scrollIntoView({behavior:'instant'})
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
if(!reduced.matches && 'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   reveal.unobserve(target)
   const stagger=target.matches('.product')?[...target.parentElement.children].indexOf(target)%4:0
   target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:650,delay:stagger*60,fill:'backwards',easing:'cubic-bezier(.2,.7,.2,1)'})
  }
 },{threshold:0.04})
 document.querySelectorAll('.inner h1,.story>*,.product,.intro .wrap,.school section h2,.programs details,.teachers>div,.mission').forEach(el=>reveal.observe(el))
 document.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{
  if(el.open)el.querySelector('p').animate([{opacity:0,translate:'0 -8px'},{opacity:1,translate:'0 0'}],{duration:330})
 }))
}
if($('#catalog')){
 const tabs=[...document.querySelectorAll('.tabs a')]
 function highlight(){
  let n=0
  tabs.forEach((a,i)=>{if($(a.hash).getBoundingClientRect().top<innerHeight*.38)n=i})
  tabs.forEach((a,i)=>a.classList.toggle('chosen',i===n))
 }
 window.addEventListener('scroll',highlight,{passive:true})
 highlight()
}
