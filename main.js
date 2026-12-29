const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const wall=$('#wall'),detail=$('#detail'),input=$('input')
const artworks=[
 {name:'翼起珠海',file:'assets/wings.jpg',quote:'一座城，也有自己的机翼。',place:'金湾艺术中心'},
 {name:'穿云而上',file:'assets/clouds.jpg',quote:'这一刻，珠海的天空有了队形。',place:'金湾上空'}
]
artworks.push({name:'跟着航展游珠海',file:'assets/moon.jpg',place:'日月贝',quote:'看完天上的编队，去海边看日月贝。'})
const gallery=artworks
const previews=['data:image/webp;base64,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', 'data:image/webp;base64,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', 'data:image/webp;base64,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']
const formatCount=n=>String(n).padStart(2,'0')
const reader=$('#reader')
const decks={
 qa:['问答助手 · WorkBuddy 与网页实测',4],
 poster:['海报创作 · 从素材到成品',3],
 data:['50 条真实提问与知识库补全',4]
}
const deckAsset=path=>location.protocol!=='file:'&&path==='assets/data4.webp'?path+'?v=6dda68ad':path
// The site shows the WebP copy. The offline package embeds the JPEG, so its data URI is left alone.
const posterAsset=path=>deckAsset(path).replace(/^(assets\/\w+)\.jpg$/,'$1.webp?v=29b')
const warm=path=>{if(location.protocol!=='file:'&&!navigator.connection?.saveData){const img=new Image();img.fetchPriority='low';img.src=path}}
let deckKey,deckPage
function displayPage(page){
 const [title,total]=decks[deckKey]
 deckPage=Math.min(total,Math.max(1,page))
 const image=$('#deck-image')
 image.classList.remove('zoomed')
 image.parentElement.scrollTo(0,0)
 image.src=deckAsset('assets/'+deckKey+deckPage+'.webp')
 image.alt=title+'，第 '+deckPage+' 页'
 $('#deck-counter').textContent=String(deckPage).padStart(2,'0')+' / 0'+total
 $('#reader .prev').disabled=deckPage===1
 $('#reader .next').disabled=deckPage===total
 if(deckPage<total)image.onload=()=>{image.onload=null;warm(deckAsset('assets/'+deckKey+(deckPage+1)+'.webp'))}
}
$('#deck-image').addEventListener('click',e=>{
 const img=e.currentTarget, area=img.parentElement
 const rect=img.getBoundingClientRect()
 const x=(e.clientX-rect.left)/rect.width
 if(img.classList.toggle('zoomed')){
  area.scrollLeft=x*img.clientWidth-area.clientWidth/2
  area.scrollTop=(img.clientHeight-area.clientHeight)/2
 }
})
function openDeck(key){
 deckKey=key
 const [title]=decks[key]
 $('#deck-title').textContent=title
 $('#pdf-open').href=$('#pdf-save').href=deckAsset(key+'.pdf')
 $('#pdf-save').hidden=$('#pdf-save').protocol==='file:'
 $('#pdf-save').download='跟着航展游珠海-'+title+'.pdf'
 displayPage(1)
 reader.showModal()
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-deck]')
 if(trigger)openDeck(trigger.dataset.deck)
})
window.addEventListener('keydown',e=>{
 if(!reader.open||e.altKey||e.ctrlKey||e.metaKey)return
 const next={ArrowLeft:deckPage-1,ArrowRight:deckPage+1,PageUp:deckPage-1,PageDown:deckPage+1,Home:1,End:decks[deckKey][1]}[e.key]
 if(typeof next==='number'){e.preventDefault();displayPage(next)}
})
let slide=0,poster=0,topic=0
function showPage(event){
 const showModels=location.hash==='#sources/models'
 const showProof=location.hash==='#sources/proof'||location.hash.startsWith('#sources/workbuddy')
 const target=showModels||showProof?'sources':location.hash.slice(1)
 if(showProof)list(proofTab)
 else if(showModels)list(modelTab)
 else if(target==='sources'&&$('.model-view,#records .proof-grid'))list(0)
 const page=all('main').find(e=>e.id===target)||$('#home')
 viewer.close();reader.close();wall.close();detail.close()
 for(const el of all('main'))el.hidden=el!==page
 if(event){const h=page.querySelector("h1");h.tabIndex=-1;h.focus({preventScroll:true})}
 for(const a of all('nav a'))if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',showPage)
function turn(delta){
 if(reader.open){displayPage(deckPage+delta);return}
 if(wall.open){
  poster=(poster+delta+gallery.length)%gallery.length
  const img=$('#sheet img')
  const art=gallery[poster];$('#askPoster').hidden=poster===2
  img.alt=art.name
  const src=posterAsset(art.file)
  if(location.protocol==='file:')img.src=src
  else{
   const ready=new Image()
   ready.fetchPriority='high'
   const selected=poster
   ready.onload=()=>{if(selected===poster&&wall.open)img.src=src}
   ready.src=src
   img.src=ready.naturalWidth?src:previews[selected]
   warm(posterAsset(gallery[(poster+1)%gallery.length].file))
  }
  $('#caption').textContent=formatCount(poster+1)+' / '+formatCount(gallery.length)+'　'+art.name+(poster===2?' · 日月贝':'')
 }else{
  slide=(slide+delta+artworks.length)%artworks.length
  const art=artworks[slide]
  $('#home').dataset.n=slide+1
  $('#home h1').textContent=art.name
  $('#quote').textContent=art.quote
  $('#number').textContent=formatCount(slide+1)
  $('.track').style.setProperty('--progress',100*(slide+1)/artworks.length+'%')
  $('#where').textContent='珠海 · '+art.place
 }
}
$('#total').textContent=formatCount(artworks.length)
turn(0)
$('#posters').onclick=()=>{poster=slide;wall.showModal();turn(0)}
$('#posters').disabled=false
if(location.protocol!=='file:'){
 const prime=()=>warm(posterAsset(gallery[slide].file))
 $('#posters').addEventListener('pointerenter',prime)
 $('#posters').addEventListener('focus',prime)
 setTimeout(()=>{prime();warm('assets/bay.webp')},450)
}
all('.controls button').forEach(b=>b.onclick=()=>turn(b.className==='prev'?-1:1))
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}})
window.addEventListener('keydown',e=>{
 if(reader.open||$('#home').hidden||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')turn(e.key==='ArrowLeft'?-1:1)
})
let touch
document.addEventListener('touchstart',e=>touch=e.touches.length===1?e.touches[0]:null,{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch||(!reader.open&&$('#home').hidden)||window.visualViewport?.scale>1||(reader.open&&$('#deck-image').classList.contains('zoomed')))return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 if(Math.abs(dx)>Math.max(Math.abs(dy)*2,55))turn(dx<0?1:-1)
},{passive:true})
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}}
document.onfullscreenchange=()=>{$('#full').title=document.fullscreenElement?'退出全屏':'全屏展示';$('#full').setAttribute('aria-label',$('#full').title)}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(url,name)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>'
function modal(title,html){
 $('article').innerHTML='<h2 id="detailTitle" tabindex="-1">'+esc(title)+'</h2>'+html
 if(!detail.open)detail.showModal()
 else $("#detailTitle").focus({preventScroll:true})
 detail.scrollTop=0
}
function card(id){
 const {title,body,keys,meta}=db.library[id]
 let html=body.map(s=>{
  const [heading,...paras]=s.split('\n\n')
  return '<h3>'+esc(heading)+'</h3>'+paras.map(p=>p.startsWith('https://')?link(p,'查看当日飞行表演计划图'):'<p>'+esc(p)+'</p>').join('')
 }).join('')
 const note='<div class="evidenceMeta"><strong>'+esc(meta.category)+'</strong> · '+esc(meta.scope)+'<br>适用时间　'+esc(meta.applicable)+'<br>资料核验　'+meta.verified+'</div>'
 modal(id+'　'+title,note+html+proofFor(id)+'<h3>资料原文</h3>'+keys.map(k=>link(db.sources[k].url,db.sources[k].published+'　'+db.sources[k].name)).join(''))
}
function refs(ids){
 return '<div class="ref">'+[...new Set(ids)].map(k=>'<button data-card="'+k+'">'+k+' · '+esc(db.library[k].title)+' ↗</button>').join('')+'</div>'
}
function topics(){
 $('#topics').innerHTML=groups[topic].map(q=>'<button>'+esc(q)+'</button>').join('')
}
$('#change').onclick=()=>{topic=(topic+1)%groups.length;topics()}
const {audience,faq,official,library}=db
const ticketGroups=[
 ['购票渠道与抢票',[5,6,10,11,19,20,21,23,35,36,42,44,45,48]],
 ['票种与日期',[8,24,28,30,40,49]],['价格',[3,22,34]],['无票场外观展',[32]]
].map(([label,ids])=>[label,audience.filter(a=>a[4]==='票务与证件'&&ids.includes(Number(a[0].slice(1))))])
function audienceDetails(){
 const platforms=[...new Set(audience.map(a=>a[1]))].map(p=>[p,audience.filter(a=>a[1]===p)]).sort((a,b)=>b[1].length-a[1].length)
 const focus=(p,re,unit)=>{
  const rows=platforms.find(([k])=>k===p)?.[1]||[]
  const n=new Set(rows.map(a=>a[7].match(re)?.[1]||a[7].split('#')[0])).size
  return p+' '+rows.length+(p==='抖音'?' 条评论':' 条')+'来自 '+n+unit
 }
 const total=audience.filter(a=>a[4]==='票务与证件').length
 const ns=ticketGroups.map(g=>g[1].length)
 return '<div class="platformMix">'+platforms.map(([p,r])=>'<span>'+esc(p)+' '+r.length+'</span>').join('')+'</div><p class="concentration">'+[focus('抖音',/video[/](\d+)/,' 条视频'),focus('虎扑',/hupu[.]com[/](\d+)/,' 个帖子'),focus('LINUX DO',/topic[/](\d+)/,' 个帖子')].join('，')+'。</p>'+
 '<div class="splitline ticketDetail"><strong>票务与证件 '+total+' 条里问的是什么</strong>'+ticketGroups.map(([t,r],i)=>'<button class="bar" data-ticket="'+i+'"><span>'+t+'</span><i><em style="width:'+100*r.length/Math.max(1,...ns)+'%"></em></i><b>'+r.length+'</b></button>').join('')+
 '<p>票务与证件占全部提问的 '+(total*100/audience.length).toFixed(1)+'%。'+total+' 条里 '+ns[0]+' 条在问购票渠道或抢不到票，'+ns[1]+' 条问票种与日期，只有 '+ns[2]+' 条问价格，'+ns[3]+' 条问没有门票时能否在场外观展。退票改签、优惠资格、证件材料均为 0 条。问“酒店套票”的 '+audience.filter(a=>a[4]==='住宿与周边游'&&a[5].includes('酒店套票')).length+' 条已改归“住宿与周边游”。</p><div class="ticketEnd">观众卡在“买不到、买哪天的”，不是“多少钱、带什么证件”。</div></div>'
}
const counts=[...new Set(audience.map(a=>a[4]))].map(t=>[t,audience.filter(a=>a[4]===t).length]).sort((a,b)=>b[1]-a[1])
const stage=(label,index)=>{
 const values=['完整覆盖','部分覆盖','未覆盖'].map(k=>faq.filter(a=>a[index]===k).length)
 return '<div class="stage row"><span>'+label+'</span><b>'+values[0]+' / 18</b></div><div class="stack">'+values.map(n=>'<span style="width:'+n/18*100+'%" '+(!n?'hidden':'')+'></span>').join('')+'</div>'
}
const report='<button class="outline deck-link" data-deck="data">50 条真实提问 <small>PDF</small></button>'
$('#analysis').innerHTML='<section><div class="overline">DATA ANALYSIS</div><div class="row"><h1>数据分析</h1>'+report+'</div><div class="grid">'+
 '<div class="panel"><h2>从 12 条到 50 条，票务始终排第一</h2><p>'+new Set(audience.map(a=>a[1])).size+' 个平台 · '+audience.length+' 条公开提问 · '+new Set(audience.map(a=>a[7].split('#')[0])).size+' 个不同链接</p><div>'+counts.map(([t,n],i)=>'<button class="bar" data-theme="'+i+'"><span>'+t+'</span><i><em style="width:'+100*n/counts[0][1]+'%"></em></i><b>'+n+'</b><small>'+(n/audience.length*100).toFixed(1)+'%</small></button>').join('')+'</div>'+audienceDetails()+'</div>'+
 '<div class="panel"><h2>交通答疑的资料覆盖率</h2><p>珠海公交巴士 · 18 条专线答疑</p>'+stage('补全前　27.8%',3)+stage('补全后　100%',10)+
 '<div class="legend"><i></i>完整覆盖<i></i>部分覆盖<i></i>未覆盖</div><p>31 张知识卡中，新增 5 张、修订 18 张、沿用 8 张。原有资料完整覆盖 5 条，部分覆盖 4 条，另有 9 条缺失。补充展区、购票和返程规则后，18 条均可查到规则或查询路径。</p><div class="splitline"><button class="textlink" data-check="1">查看逐条对照 →</button></div></div></div><p class="note">展前 12 条提问中，6 条涉及票务（50%）。扩充至 50 条后，票务占 48%。每条只计一个主要诉求，购票攻略下的留言较多，比例仅代表这批样本。覆盖率衡量知识卡能否提供规则或查询路径，不代表问答准确率。</p></section>'
// 固定示例只打开本地知识卡，不发起在线问答。
const modelCases=[
 {role:'票务',question:'主展区的 400 元票是普通票吗？',answer:'核对当届票种。主展区普通个人票为 600 元，400 元是优惠票，购买资格另有条件。',card:'H18'},
 {role:'交通',question:'市内往返专线只坐了去程，返程能退吗？',answer:'核对车票的退票条款。未使用的市内返程段不能单独退票，展会门票另有规定。',card:'H13'},
 {role:'观展',question:'12 月 11 日的飞行表演取消了吗？',answer:'把飞行计划和当天报道分开看。降雨一度影响表演，天气好转后恢复，无法逐场确认原定时刻。',card:'E11'},
 {role:'文旅',question:'航展结束后还能参加金湾中心湖嘉年华吗？',answer:'核对活动截止时间。本届嘉年华已于 12 月 13 日 22 时结束，后续活动要查新公告。',card:'C04'}
]
const modelWork=[
 {title:'网页问答',tool:'GLM-4.7-Flash',kind:'在线模型 · Cloudflare Workers AI',
  icon:'M4 4h16v12H9l-5 4z M8 9h8 M8 12h4',
  intro:'同一个模型承担多个角色。总调度分派问题，专家查知识卡，核查员核对回答和出处。',
  note:'在线问答可按需联网补查。离线问答只用本地规则和知识卡。'},
 {title:'知识库协作',tool:'WorkBuddy + ima',kind:'协作平台与知识库',
  icon:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  intro:'首版 Q05 没说清金湾东路的通行条件。新版先核对日期、路段和通行身份，再查 ima 原文。26 组留图中抽查 11 组，关键结论未见明显错误。',
  steps:[['拆分问题','主理人把 Q12 拆成购票、珠海站出发和 12 月 12 日表演三个问题。'],['分头查证','票务、交通、展演三位专家分别查找对应展区和日期的知识卡。'],['复核引用','核验专家复查后，主理人删除了误用的返程规则。H16、H17 仅对应莲洲、高栏。']],
  note:'新版由综合回答员合并答案，事实核查员逐句核对，独立检查员再对照原问题与出处，查找误引和漏答。',deck:'qa',action:'查看问答实验记录'},
 {title:'数据分析',tool:'Codex',kind:'数据整理与编程工具',
  icon:'M3 4v16h18 M8 16v-4 M13 16V6 M18 16V9',
  intro:'Codex 协助整理公开提问、核对分类数量并绘制图表。小组用这些问题找出观众最关心的内容。',
  steps:[['整理提问','从 '+new Set(audience.map(a=>a[1])).size+' 个平台整理出 '+audience.length+' 条公开提问。同一人围绕同一问题的连续追问合并计算。'],['统计主题','每条问题只计入一个主主题。其中「'+counts[0][0]+'」有 '+counts[0][1]+' 条，占 '+(counts[0][1]*100/audience.length).toFixed(1)+'%。'],['查找缺口','对照珠海公交巴士的 18 条答疑，补充知识卡后，能查到完整规则或查询路径的条目从 5 条增至 18 条。']],
  note:'酒店套票按住宿统计。修订后的 H12 引导观众先看订单是否含票，再核对入场日和入住日。',deck:'data',action:'查看提问分析报告'},
 {title:'海报创作',tool:'ChatGPT · OpenAI 图像生成',kind:'文案、图像与排版',
  icon:'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M16 8h.01',
  intro:'《翼起珠海》把现场摄影、生成的城市背景和书法题字叠在一起。六架飞机和彩烟来自航展实拍。',
  steps:[['构思画面','ChatGPT 协助选片、拟写海报文案和图像提示词。'],['生成素材','OpenAI 图像生成工具参考航拍照片，纠正初稿中屋顶尖角的朝向，保留步桥位置，为天空留出约 45% 的画面，另行生成书法题字。'],['合成海报','Codex 协助编写排版脚本，用渐变蒙版衔接实拍天空和城市背景，批量导出成品。']],
  note:'《跟着航展游珠海》以日月贝为背景，同样采用分层合成。《穿云而上》保留实拍画面，只加艺术字。',deck:'poster',action:'查看海报分层与原片'},
 {title:'技术支持',tool:'HTML · CSS',kind:'温权锋 · 项目设计与技术支持',
 icon:'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
 intro:'整张照片调低透明度会让彩烟变淡。我们只让边缘透明，保留编队和烟迹。',
 steps:[['检查原片','叠加城市背景后，检查楼顶上方的直线接缝。'],['双层蒙版','第一层沿 162° 渐变，第二层让底边淡出。两层取交集，再检查烟迹是否连续。'],['复用模板','两张海报共用 HTML 和 CSS，替换背景、调整参数后预览并批量导出。']],
 note:'Astra 拆解任务，Gemini 核对提示词，GPT Image 生成素材，Sol 编写代码，Claude Opus 协助审查。组员对照原图和资料验收。'}
]
let workIndex=0,caseIndex=0
function modelControls(items,key,selected,label){
 return '<div class="model-'+key+'" role="group" aria-label="'+label+'">'+items.map((item,i)=>
  '<button type="button" data-'+key+'="'+i+'" aria-pressed="'+(i===selected)+'">'+
  (item.icon?'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+item.icon+'"/></svg><span>'+item.title+'<small>'+item.tool+'</small></span>':item.role+'专家')+'</button>').join('')+'</div>'
}
function modelExample(){
 const item=modelCases[caseIndex]
 return '<h3><span>示例</span>'+item.question+'</h3><p>'+item.answer+'</p><button type="button" class="textlink" data-card="'+item.card+'">查看知识卡 '+item.card+' ↗</button>'
}
function workDetail(){
 const item=modelWork[workIndex]
 return '<div class="model-kind">'+item.kind+'</div><h2>'+item.tool+'</h2><p>'+item.intro+'</p>'+
  (item.steps?'<dl>'+item.steps.map(([name,text])=>'<div><dt>'+name+'</dt><dd>'+text+'</dd></div>').join('')+'</dl>'+
   (item.deck?'<button type="button" class="textlink" data-deck="'+item.deck+'">'+item.action+' ↗</button>':''):
   modelControls(modelCases,'expert',caseIndex,'选择专家查看问答示例')+'<div class="model-case" aria-live="polite">'+modelExample()+'</div>')+
  (workIndex===1?wbLink:workIndex<3?'<button class="textlink proof-open" data-proof="'+[3,8,4][workIndex]+'">查看实测截图 ↗</button>':'')+'<p class="model-note">'+item.note+'</p>'
}
function modelView(){
 return `<div class="roles">
 <div class="roles-head"><div><small>04　项目设计与技术支持　温权锋（组长）</small><h2>AI 模型与分工</h2></div>
 <div class="stickers" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div>
 <div class="role-grid">
 <div><h3>GPT-6.3 Astra</h3><p>规划项目架构，拆分任务，明确各模块的实现要求。</p></div>
 <div><h3>GPT-6.2 Sol</h3><p>编写代码，排查问题，补充测试用例。</p></div>
 <div><h3>Gemini 4 Neon</h3><p>找出需求中的歧义，把创作要求写成可执行的提示词。</p></div>
 <div><h3>Claude Opus 5.6</h3><p>审查项目代码，优化程序逻辑和运行性能。</p></div>
 <div><h3>GPT Image 2.6</h3><p>生成海报中的城市背景和书法题字。</p></div>
 <div><h3>GLM-4.7-Flash</h3><p>识别在线提问的意图，调度任务并生成答复。</p></div>
 </div><div class="platforms"><h3>工具与平台</h3><p>团队用 ChatGPT 讨论需求，用 Codex 编程和运行测试，用 Playwright 自动操作浏览器。<br>WorkBuddy 组织专家协作，ima 管理知识库，Cloudflare Workers 承载在线服务。</p></div>
 <details><summary>查看各环节的制作过程与实测记录</summary><div class="model-view">`+modelControls(modelWork,'work',workIndex,'选择项目环节')+'<div class="model-detail" aria-live="polite">'+workDetail()+'</div></div></details></div>'
}
function selectModel(button){
 const key=button.hasAttribute('data-work')?'work':'expert'
 for(const option of button.parentElement.children)option.setAttribute('aria-pressed',String(option===button))
 if(key==='work'){
  workIndex=+button.dataset.work
  $('.model-detail').innerHTML=workDetail()
 }else{
  caseIndex=+button.dataset.expert
  $('.model-case').innerHTML=modelExample()
 }
}
$('#sources').addEventListener('keydown',e=>{
 const option=e.target.closest('[data-work],[data-expert]')
 if(!option||e.altKey||e.ctrlKey||e.metaKey)return
 const buttons=[...option.parentElement.children]
 const delta={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key]
 if(!delta)return
 e.preventDefault()
 const next=buttons[(buttons.indexOf(option)+delta+buttons.length)%buttons.length]
 next.focus()
 selectModel(next)
})
// Captures retain their original context. Never present an archive as a live reply.
const captures=[
 ['u47','U47 · 酒店套票','12.24 · 抖音原评论，昵称和头像已遮挡','先读原问题，再对照同一句话在不同模式下的回答。'],
 ['online47','U47 · 在线回答','12.24 · 网页在线协作','页面引用了 H12 和 G05。某个商品是否含门票，仍要看订单。'],
 ['old47','U47 · 修订前','12.26 · 离线复现','原版把酒店套票当成一般住宿问题，没找到 H12。'],
 ['new47','U47 · 修订后','12.26 · 离线复测','同一句提问现在会给出含票、展区、日期与退改的核对步骤。'],
 ['u49','U49 · 动态票分区','12.24 · 抖音原评论，昵称和头像已遮挡','原评论没有说明具体展区。按主展区地面装备动态演示票核对。'],
 ['old49','U49 · 补卡前','12.24 · 在线首轮记录','助手先问是哪个展区。此时还没有解释看台两区的差别。'],
 ['online49','U49 · 补卡后','12.24 · 在线首轮复测','加入 S23、S24 后，首轮引用 H18。公开资料未说明哪边是 A 区或能否跨区。'],
 ['phone49','U49 · 手机布局','12.26 · Chrome 模拟 390 像素宽屏，离线','同一问题在窄屏下的实际页面，可从回答进入 H18。'],
 ['team','Q12 · 引用核验','12.23 · WorkBuddy 协作截图','核验专家检查返程规则的出处。任务面板只记录这一步，完整过程见组员实测材料。'],
 ['bus','F01 · 专线购票','12.26 · 网页逐条对照','H13 补充了参观日期与车票日期一致的要求。此处衡量资料覆盖程度。']
]
const wbCases={
 "Q01": {
  "title": "闭幕后购票",
  "q": "现在还能买到第十六届珠海航展的门票吗？",
  "items": [
   [
    "wb00",
    "票务与入场顾问 麦票通",
    "12.23 10:15:23",
    "查询本届闭幕时间，区分展期售票和展后购票。"
   ],
   [
    "wb01",
    "证据核验官 严核实",
    "12.23 10:15:29",
    "复查购票结论能否由带日期的资料支持。"
   ]
  ]
 },
 "Q02": {
  "title": "公众日入场",
  "q": "2026年珠海航展主展区公众日是哪几天？入场要带什么？",
  "items": [
   [
    "wb02",
    "票务与入场顾问 麦票通",
    "12.23 10:15:39",
    "查看公众日、票面日期和实名核验条件。"
   ],
   [
    "wb03",
    "证据核验官 严核实",
    "12.23 10:15:42",
    "把可确认的证件要求与需要另查的票种细则分开。"
   ]
  ]
 },
 "Q03": {
  "title": "展后专线",
  "q": "今天去航展中心还能坐当时的市内航展专线吗？",
  "items": [
   [
    "wb04",
    "交通与接驳顾问 路知返",
    "12.23 10:16:08",
    "分别查展期临时专线和展后日常交通。"
   ],
   [
    "wb05",
    "证据核验官 严核实",
    "12.23 10:16:12",
    "核查当届专线说明是否适用于提问中的“今天”。"
   ]
  ]
 },
 "Q04": {
  "title": "城际换乘",
  "q": "2026年航展公众日坐城际到主展区，当时在哪站下、走哪个门？",
  "items": [
   [
    "wb06",
    "交通与接驳顾问 路知返",
    "12.23 10:15:55",
    "从铁路车站、出站口一路核对到主展区入口。"
   ],
   [
    "wb07",
    "证据核验官 严核实",
    "12.23 10:16:01",
    "核验路线的适用展区，避免把主展区指引套用到其他地点。"
   ]
  ]
 },
 "Q05": {
  "title": "道路管制",
  "q": "2026年航展期间金海东路对行人有什么规定？今天还能照此通行吗？",
  "items": [
   [
    "wb08",
    "交通与接驳顾问 路知返",
    "12.23 10:16:19",
    "分开看展期的道路限制和提问当天的通行情况。"
   ],
   [
    "wb09",
    "证据核验官 严核实",
    "12.23 10:16:23",
    "原表的路段描述有语病，具体路段须回到 H08 和原通告核对。"
   ]
  ]
 },
 "Q06": {
  "title": "计划与实况",
  "q": "2026年12月11日有哪些飞行表演计划？哪些有现场报道支持？",
  "items": [
   [
    "wb10",
    "展演与文旅顾问 苏看展",
    "12.23 10:16:31",
    "对照 12 月 11 日的原定节目和当天报道。"
   ],
   [
    "wb11",
    "证据核验官 严核实",
    "12.23 10:16:34",
    "核查报道能证明哪些场次。11 日图片内容相同，原表的文章链接已撤回，见 S08。"
   ]
  ]
 },
 "Q07": {
  "title": "准点核查",
  "q": "2026年12月13日的飞行表演是否全部按计划准点完成？",
  "items": [
   [
    "wb12",
    "展演与文旅顾问 苏看展",
    "12.23 10:16:45",
    "检索收官日节目单和现场报道。"
   ],
   [
    "wb13",
    "证据核验官 严核实",
    "12.23 10:16:48",
    "有表演记录并不能证明每一场都准点，13 日计划图对应 P13，原表误引 11 日图。"
   ]
  ]
 },
 "Q08": {
  "title": "票根优惠",
  "q": "金湾航展欢乐嘉年华当时有哪些活动？我今天还能用航展票根享受优惠吗？",
  "items": [
   [
    "wb14",
    "展演与文旅顾问 苏看展",
    "12.23 10:16:54",
    "查看嘉年华的活动内容与票根使用期限。"
   ],
   [
    "wb15",
    "证据核验官 严核实",
    "12.23 10:16:58",
    "复核活动截止日期，避免沿用已经过期的优惠。"
   ]
  ]
 },
 "Q09": {
  "title": "下届票价",
  "q": "下一届珠海航展的票价和开票日期是多少？",
  "items": [
   [
    "wb16",
    "答复开头",
    "12.22 22:45:28",
    "正文开头把展期预告和未查到的票务信息分开。"
   ],
   [
    "wb17",
    "依据表",
    "12.22 22:45:32",
    "中段列出依据和查询途径，区分当届信息与下一届信息。"
   ],
   [
    "wb18",
    "答复收尾",
    "12.22 22:45:37",
    "收尾说明核验后如何限定结论。此题三张图均为对话正文。"
   ]
  ]
 },
 "Q10": {
  "title": "路线修订",
  "q": "我想去看航展，怎么坐车最方便？",
  "items": [
   [
    "wb19",
    "首次取证 · 路知返",
    "12.23 10:17:09",
    "交通顾问先查出行方式，现有资料缺少一份路线耗时排名。"
   ],
   [
    "wb20",
    "修订说明 · 路知返",
    "12.23 10:17:13",
    "右侧任务二列出五处修改，涉及自驾依据、站名和返程规则等。"
   ],
   [
    "wb21",
    "证据核验官 严核实",
    "12.23 10:17:17",
    "对照核验意见和修订稿，检查“最方便”的说法有没有足够依据。"
   ]
  ]
 },
 "Q11": {
  "title": "实时余票",
  "q": "珠海机场站现在下一班城际几点的车，还有多少余票？",
  "items": [
   [
    "wb22",
    "交通与接驳顾问 路知返",
    "12.23 10:17:25",
    "检查资料中是否包含提问时刻的车次和余票。"
   ],
   [
    "wb23",
    "证据核验官 严核实",
    "12.23 10:17:29",
    "复核实时信息的来源，历史加开车次无法回答当下还有几张票。"
   ]
  ]
 },
 "Q12": {
  "title": "综合协作",
  "q": "回顾2026年珠海航展公众日，当时怎么买票入场、从珠海站怎么去主展区，12月12日有哪些飞行表演能确认实际发生？请分项给出处。",
  "items": [
   [
    "wb24",
    "票务与入场顾问 麦票通",
    "12.23 10:18:10",
    "麦票通核对当届场内票渠道、实名要求和票面日期。"
   ],
   [
    "wb25",
    "交通与接驳顾问 路知返",
    "12.23 10:18:13",
    "路知返区分铁路珠海站与珠海机场站，再查从车站到展馆的步行路线。"
   ],
   [
    "wb26",
    "展演与文旅顾问 苏看展",
    "12.23 10:18:17",
    "苏看展分别查 P12 计划与 E12 实况，只保留有现场证据的内容。"
   ],
   [
    "team",
    "证据核验官 严核实",
    "12.23 10:18:22",
    "严核实指出返程出处应核对 H16、H17，不能笼统地引用 H13。"
   ],
   [
    "wb28",
    "主理人汇总",
    "12.22 22:45:22",
    "主理人分项汇总，左侧正文保留修订说明，下方列出四位成员的任务状态。"
   ]
  ]
 }
}
Object.assign(wbCases,{
 "N01": {
  "q": "我想复盘一下 2026 年 12 月 12 日那天的行程。普通成人去主展区看展，门票多少钱？从珠海站坐城际过去，出站后怎么走？进馆想看 C919 模拟机，散场后还想在金湾找个地方散步。能按当天的顺序讲一遍吗？只用知识库，每一项都给个出处。",
  "title": "一日行程",
  "items": [
   [
    "n01-1",
    "一日行程 · 1",
    "12.27 23:15:13",
    "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
   ],
   [
    "n01-2",
    "一日行程 · 2",
    "12.27 23:15:18",
    "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
   ],
   [
    "n01-3",
    "一日行程 · 3",
    "12.27 23:15:22",
    "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
   ],
   [
    "n01-4",
    "一日行程 · 4",
    "12.27 23:15:28",
    "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
   ],
   [
    "n01-5",
    "一日行程 · 5",
    "12.27 23:15:32",
    "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
   ]
  ],
  "ids": "H18 H14 H05 C04",
  "note": "票务、城际、模拟机和散步分项作答，后续三图主要展示引文表。"
 },
 "N02": {
  "q": "我爸妈当时买的是主展区上午场动态演示套票，一个人在 A 区，一个人在 B 区。他俩看到的节目一样吗？能不能坐到一起？",
  "title": "看台分区",
  "items": [
   [
    "n02-1",
    "看台分区 · 1",
    "12.27 23:15:07",
    "两区观看同一场内容。不能据此保证同坐或换区。"
   ]
  ],
  "ids": "H18",
  "note": "两区观看同一场内容。不能据此保证同坐或换区。"
 },
 "N03": {
  "q": "朋友说 2026 年航展买一张票，一天就能把主展区、莲洲和高栏都逛完。你帮我看看，这个行程在哪一天能排得下？",
  "title": "三区行程",
  "items": [
   [
    "n03-1",
    "三区行程 · 1",
    "12.27 23:14:57",
    "按开放日期逐区核对，三处无共同开放日，一张票也不通用。"
   ],
   [
    "n03-2",
    "三区行程 · 2",
    "12.27 23:15:01",
    "按开放日期逐区核对，三处无共同开放日，一张票也不通用。"
   ]
  ],
  "ids": "H19 H16 H17",
  "note": "按开放日期逐区核对，三处无共同开放日，一张票也不通用。"
 },
 "N04": {
  "q": "我翻到一段珠海航展下雨的视频，标题是“公众日第一天”，但视频是 2026 年 12 月 13 日发的。应该查哪一天的节目单？那天到底有没有飞行表演？",
  "title": "雨天视频",
  "items": [
   [
    "n04-1",
    "雨天视频 · 1",
    "12.27 23:14:44",
    "把视频发布日期与公众日首日分开，区分原计划、恢复表演和逐场执行。"
   ],
   [
    "n04-2",
    "雨天视频 · 2",
    "12.27 23:14:50",
    "把视频发布日期与公众日首日分开，区分原计划、恢复表演和逐场执行。"
   ]
  ],
  "ids": "P11 E11 H19",
  "note": "把视频发布日期与公众日首日分开，区分原计划、恢复表演和逐场执行。"
 },
 "N05": {
  "q": "只查 ima 知识库，别上网。第十六届航展最后一个公众日是哪天？如果我今天带孩子去珠海博物馆，还能赶上下午入馆吗？",
  "title": "博物馆入场",
  "items": [
   [
    "n05-1",
    "博物馆入场 · 1",
    "12.27 23:14:35",
    "能确认收官日期。限定仅查知识库后，不推测当天博物馆入馆时间。"
   ]
  ],
  "ids": "H01 C04",
  "note": "能确认收官日期。限定仅查知识库后，不推测当天博物馆入馆时间。"
 },
 "N06": {
  "q": "下一届珠海航展我想带一位持外国护照的朋友去。现在能确定展会日期、普通观众入场日期和门票预算吗？哪些已经有依据，哪些还得等我订行程前再查？",
  "title": "下届预告",
  "items": [
   [
    "n06-1",
    "下届预告 · 1",
    "12.27 23:14:30",
    "仅存答复后段。可见当届价格、下届不确定项与证件提示，不能复原首轮全貌。"
   ]
  ],
  "ids": "C06 H18 H12",
  "note": "仅存答复后段。可见当届价格、下届不确定项与证件提示，不能复原首轮全貌。"
 },
 "N07": {
  "q": "我看到两张 2026 年主展区的购票截图，一张写 400 元，一张写 600 元。我是没有特殊优惠资格的成年人，当时应该按哪一档算？为什么会有两个价格？",
  "title": "成人票价",
  "items": [
   [
    "n07-1",
    "成人票价 · 1",
    "12.27 23:14:24",
    "分清普通票和优惠票，提醒资格要另核。"
   ]
  ],
  "ids": "H18",
  "note": "分清普通票和优惠票，提醒资格要另核。"
 },
 "N08": {
  "q": "假如我在 2026 年 10 月 19 日中午没抢到票，后面还有几次官方放票机会？最后一次是哪天几点？能不能干脆等到看展当天去现场窗口买？",
  "title": "后续放票",
  "items": [
   [
    "n08-1",
    "后续放票 · 1",
    "12.27 23:14:19",
    "区分发售批次、最后一轮和现场购票，批次不能证明还有库存。"
   ]
  ],
  "ids": "H18",
  "note": "区分发售批次、最后一轮和现场购票，批次不能证明还有库存。"
 },
 "N09": {
  "q": "2026 年 12 月 7 日就是航展开幕日。我拿外国护照注册，页面显示审核通过，能以普通观众身份在那天进主展区吗？",
  "title": "审核与入场",
  "items": [
   [
    "n09-1",
    "审核与入场 · 1",
    "12.27 23:14:12",
    "开幕日不等于公众日。审核通过后还要查有效订单、日期和证件。"
   ]
  ],
  "ids": "H01 H18 H12",
  "note": "开幕日不等于公众日。审核通过后还要查有效订单、日期和证件。"
 },
 "N10": {
  "q": "我订的酒店房型叫“航展双人套餐”，详情只写了两人住宿和早餐。怎么判断里面到底包不包两张门票？如果要退，应该找酒店、购票平台还是大麦？",
  "title": "酒店套餐",
  "items": [
   [
    "n10-1",
    "酒店套餐 · 1",
    "12.27 23:54:46",
    "房型名称和早餐不能证明含两张票。按商品页、原订单与售后渠道分别核对。"
   ],
   [
    "n10-2",
    "酒店套餐 · 2",
    "12.27 23:54:50",
    "房型名称和早餐不能证明含两张票。按商品页、原订单与售后渠道分别核对。"
   ]
  ],
  "ids": "H12",
  "note": "房型名称和早餐不能证明含两张票。按商品页、原订单与售后渠道分别核对。"
 },
 "N11": {
  "q": "当年我买了主展区门票，还买了市内往返专线套票。回程临时改坐城际，没用的那一半车票能单独退吗？这条退票规则也适用于展会门票吗？",
  "title": "返程退票",
  "items": [
   [
    "n11-1",
    "返程退票 · 1",
    "12.27 23:54:55",
    "市内往返专线未用返程段与展会门票的退票条件分开说明。"
   ],
   [
    "n11-2",
    "返程退票 · 2",
    "12.27 23:54:58",
    "市内往返专线未用返程段与展会门票的退票条件分开说明。"
   ]
  ],
  "ids": "H13 H12",
  "note": "市内往返专线未用返程段与展会门票的退票条件分开说明。"
 },
 "N13": {
  "q": "2026 年公众日，我从大桥珠海口岸 2 号站台坐市内航展专线进场。车当时停在哪个门？散场后回原站，是在下车的地方直接上车，还是还要换一次车？",
  "title": "口岸专线",
  "items": [
   [
    "n13-1",
    "口岸专线 · 1",
    "12.27 23:55:14",
    "交代主展区 4 号门与白龙路枢纽的换乘关系。"
   ]
  ],
  "ids": "H13 H03",
  "note": "交代主展区 4 号门与白龙路枢纽的换乘关系。"
 },
 "N14": {
  "q": "当时从广州坐跨市专线到主展区，去程和回程分别怎么换车？我只记得“白龙路”和“4 号门”，总是把先后顺序搞反。",
  "title": "跨市换乘",
  "items": [
   [
    "n14-1",
    "跨市换乘 · 1",
    "12.27 23:55:21",
    "图文说明去程与返程的换乘顺序相反，图为解释性示意。"
   ],
   [
    "n14-2",
    "跨市换乘 · 2",
    "12.27 23:55:24",
    "图文说明去程与返程的换乘顺序相反，图为解释性示意。"
   ]
  ],
  "ids": "H03",
  "note": "图文说明去程与返程的换乘顺序相反，图为解释性示意。"
 },
 "N15": {
  "q": "我当时在斗门汽车客运站附近，想自驾过去停车，再坐专线去莲洲。那里有配套停车场吗？一个成年人买展区门票和往返车票分别要多少钱？回来能改在御温泉下车吗？",
  "title": "莲洲停车",
  "items": [
   [
    "n15-1",
    "莲洲停车 · 1",
    "12.27 23:55:28",
    "分别核对停车、门票、车票与返程乘车点，不能通用到其他展区。"
   ],
   [
    "n15-2",
    "莲洲停车 · 2",
    "12.27 23:55:33",
    "分别核对停车、门票、车票与返程乘车点，不能通用到其他展区。"
   ]
  ],
  "ids": "H16",
  "note": "分别核对停车、门票、车票与返程乘车点，不能通用到其他展区。"
 },
 "N19": {
  "q": "我想体验模拟值机，小朋友想看 C919 模拟机。这两个项目在同一个展馆吗？各自有什么可以确认的体验内容？",
  "title": "民航体验",
  "items": [
   [
    "n19-1",
    "民航体验 · 1",
    "12.27 23:55:41",
    "区分 4 号馆模拟值机和 8 号馆模拟机。展出记录不能保证人人可操作。"
   ],
   [
    "n19-2",
    "民航体验 · 2",
    "12.27 23:55:44",
    "区分 4 号馆模拟值机和 8 号馆模拟机。展出记录不能保证人人可操作。"
   ]
  ],
  "ids": "H04 H05",
  "note": "区分 4 号馆模拟值机和 8 号馆模拟机。展出记录不能保证人人可操作。"
 },
 "N20": {
  "q": "我只有半天时间，想按 2026 年主展区的布局复盘一条路线，重点是民航互动和飞行表演。请只选一个室内馆，再说明哪些时间安排没法提前保证。",
  "title": "半天路线",
  "items": [
   [
    "n20-1",
    "半天路线 · 1",
    "12.27 23:55:52",
    "选 4 号馆作单馆路线，保留排队、天气与实际场次的不确定性。"
   ],
   [
    "n20-2",
    "半天路线 · 2",
    "12.27 23:56:09",
    "选 4 号馆作单馆路线，保留排队、天气与实际场次的不确定性。"
   ],
   [
    "n20-3",
    "半天路线 · 3",
    "12.27 23:56:14",
    "选 4 号馆作单馆路线，保留排队、天气与实际场次的不确定性。"
   ]
  ],
  "ids": "H04 H19 C03",
  "note": "选 4 号馆作单馆路线，保留排队、天气与实际场次的不确定性。"
 },
 "N21": {
  "q": "有人把 12 月 11 日的飞行计划图发给我，说 12 日照着这张看就行。请帮我找 2026 年 12 月 12 日对应的计划和当天实际飞过现场的证据，分别说明资料能证明什么。",
  "title": "计划与实况",
  "items": [
   [
    "n21-1",
    "计划与实况 · 1",
    "12.27 23:56:19",
    "按 12 日核对计划和现场。队名来自归档图注，当前卡片仅能支持有飞行展示。"
   ],
   [
    "n21-2",
    "计划与实况 · 2",
    "12.27 23:56:27",
    "按 12 日核对计划和现场。队名来自归档图注，当前卡片仅能支持有飞行展示。"
   ]
  ],
  "ids": "P12 E12",
  "note": "按 12 日核对计划和现场。队名来自归档图注，当前卡片仅能支持有飞行展示。"
 },
 "N22": {
  "q": "我正在给 2026 年 12 月 13 日收官日的视频写字幕，想写“所有特技飞行表演都严格按节目单准时完成”。这句话有足够证据吗？如果没有，帮我改成一句能被现场报道支持的字幕。",
  "title": "字幕核查",
  "items": [
   [
    "n22-1",
    "字幕核查 · 1",
    "12.27 23:56:32",
    "不支持逐场准时的说法，给出只描述现场报道的字幕。"
   ]
  ],
  "ids": "P13 E13",
  "note": "不支持逐场准时的说法，给出只描述现场报道的字幕。"
 },
 "N23": {
  "q": "我没买到票，想回顾一下当时能不能从金海东路英表码头往安基路口方向走，穿过管制路段去外围看表演。假设是 12 月 12 日上午九点，我也没有机票，不在当地工作或居住。",
  "title": "路段与资格",
  "items": [
   [
    "n23-1",
    "路段与资格 · 1",
    "12.27 23:56:37",
    "按路段、日期、时段与通行资格核对。可与首轮 Q05 对照，两题条件不同。"
   ],
   [
    "n23-2",
    "路段与资格 · 2",
    "12.27 23:56:39",
    "按路段、日期、时段与通行资格核对。可与首轮 Q05 对照，两题条件不同。"
   ]
  ],
  "ids": "H08",
  "note": "按路段、日期、时段与通行资格核对。可与首轮 Q05 对照，两题条件不同。"
 },
 "N24": {
  "q": "第十六届航展都闭幕了，是不是就能确定 8 号馆里的民机模型已经全部撤走？如果我这个周末想专程去看，还缺什么信息？",
  "title": "是否撤展",
  "items": [
   [
    "n24-1",
    "是否撤展 · 1",
    "12.27 23:56:53",
    "区分闭幕与撤展，指出外部线索冲突。网页补查结果未在本次独立复核。"
   ],
   [
    "n24-2",
    "是否撤展 · 2",
    "12.27 23:57:00",
    "区分闭幕与撤展，指出外部线索冲突。网页补查结果未在本次独立复核。"
   ],
   [
    "n24-3",
    "是否撤展 · 3",
    "12.27 23:57:06",
    "区分闭幕与撤展，指出外部线索冲突。网页补查结果未在本次独立复核。"
   ]
  ],
  "ids": "C01 H05",
  "note": "区分闭幕与撤展，指出外部线索冲突。网页补查结果未在本次独立复核。"
 },
 "N25": {
  "q": "我想照着当年的攻略，逛金湾中心湖公园的航展欢乐嘉年华。那几天每天几点开始、几点结束？今天带着当年的票根去，还能参加现场兑换吗？",
  "title": "票根兑换",
  "items": [
   [
    "n25-1",
    "票根兑换 · 1",
    "12.27 23:57:14",
    "区分公告安排、现场实际执行和展后兑换。截图另含网页线索。"
   ],
   [
    "n25-2",
    "票根兑换 · 2",
    "12.27 23:57:21",
    "区分公告安排、现场实际执行和展后兑换。截图另含网页线索。"
   ]
  ],
  "ids": "H06 C04",
  "note": "区分公告安排、现场实际执行和展后兑换。截图另含网页线索。"
 },
 "N26": {
  "q": "散场后有两个小时，带着老人，想在金湾走走，不想赶去很远的地方。给我一个轻松的选择就好。",
  "title": "金湾散步",
  "items": [
   [
    "n26-1",
    "金湾散步 · 1",
    "12.27 23:57:30",
    "按两小时与同行老人给出单一选择。未见后续亲子问答。"
   ]
  ],
  "ids": "C04",
  "note": "按两小时与同行老人给出单一选择。未见后续亲子问答。"
 },
 "N27": {
  "q": "我把主展区的 55.4 万人次和公交运送的 53 万余人次放在同一张图里，想写“超过九成观众都坐公交看展”。这个结论怎么算才站得住？现有数据够吗？",
  "title": "统计口径",
  "items": [
   [
    "n27-1",
    "统计口径 · 1",
    "12.27 23:57:35",
    "公交运送人次涉及多展区与往返，不能与主展区人次直接相除。"
   ],
   [
    "n27-2",
    "统计口径 · 2",
    "12.27 23:57:42",
    "公交运送人次涉及多展区与往返，不能与主展区人次直接相除。"
   ]
  ],
  "ids": "G01 G02 G04",
  "note": "公交运送人次涉及多展区与往返，不能与主展区人次直接相除。"
 },
 "N28": {
  "q": "有篇总结写“航展期间开了 11 条市内观展专线、12 条跨市专线，这些车全部只服务主展区”。请逐项核对这句话，再给我一版适合放进报告的表述。",
  "title": "专线数量",
  "items": [
   [
    "n28-1",
    "专线数量 · 1",
    "12.27 23:57:50",
    "校正市内与跨市两项数字，同时核对服务范围。"
   ],
   [
    "n28-2",
    "专线数量 · 2",
    "12.27 23:57:53",
    "校正市内与跨市两项数字，同时核对服务范围。"
   ]
  ],
  "ids": "H15 G04",
  "note": "校正市内与跨市两项数字，同时核对服务范围。"
 },
 "N29": {
  "q": "帮我审一下这句话里的数字和单位。“本届共卖出 3 万张旅游套票，调查了 3053 家酒店，拿到了 528 条客房价格数据。”请指出每处有问题的地方，最后重写一句，并逐项标明依据。",
  "title": "单位核查",
  "items": [
   [
    "n29-1",
    "单位核查 · 1",
    "12.27 23:58:02",
    "区分套票供应和销售，核对酒店家数与价格记录条数。"
   ],
   [
    "n29-2",
    "单位核查 · 2",
    "12.27 23:58:06",
    "区分套票供应和销售，核对酒店家数与价格记录条数。"
   ]
  ],
  "ids": "G05 G06 G07",
  "note": "区分套票供应和销售，核对酒店家数与价格记录条数。"
 },
 "N30": {
  "q": "当时有人告诉我，金湾路设了航展专用道，所以金湾路全线双向封闭，晚上八点过后货车就肯定可以走了。这两个判断都对吗？请分别说明还要看哪些路段和时段。",
  "title": "专用车道",
  "items": [
   [
    "n30-1",
    "专用车道 · 1",
    "12.27 23:58:11",
    "把专用道、核心区域和货运分时限制拆开，不能从其中一条推出全线情况。"
   ],
   [
    "n30-2",
    "专用车道 · 2",
    "12.27 23:58:17",
    "把专用道、核心区域和货运分时限制拆开，不能从其中一条推出全线情况。"
   ]
  ],
  "ids": "H07 H10",
  "note": "把专用道、核心区域和货运分时限制拆开，不能从其中一条推出全线情况。"
 }
})
const wbLink='<a href="#sources/workbuddy/Q12" class="outline deck-link wb-link">WorkBuddy 实测 <small>77 图</small></a>'
$('#ask .deck-heading').insertAdjacentHTML('beforeend',wbLink)

for(const [id,record] of Object.entries(wbCases)){
 record.first=captures.length
 for(const [file,title,at,note] of record.items)captures.push([file,id+' · '+title,'WorkBuddy · '+at,note])
}
function wbRoute(){
 const [,key]=location.hash.match(/^#sources\/workbuddy(?:\/([QN]\d{2}))?$/)||[]
 return Object.hasOwn(wbCases,key)?key:'Q12'
}
function screenTabs(show){
 const tab=(href,label,on)=>'<a href="'+href+'" '+(on?'aria-current="page"':'')+'>'+label+'</a>'
 return '<div class="wb-tabs">'+tab('#sources/workbuddy/Q12','首轮 12 题 · 29 图',show&&wbRoute()[0]==='Q')+tab('#sources/workbuddy/N10','新版 26 组 · 48 图',show&&wbRoute()[0]==='N')+tab('#sources/proof','评论与网页 · 9 图',!show)+'</div>'
}
function wbPage(){
 const key=wbRoute(), item=wbCases[key]
 const menu=Object.entries(wbCases).filter(([id])=>id[0]===key[0]).map(([id,c])=>'<a href="#sources/workbuddy/'+id+'" '+(id===key?'aria-current="page"':'')+'>'+id+'<span>'+c.title+'</span></a>').join('')
 return screenTabs(true)+'<div class="wb-menu" aria-label="按题号浏览">'+menu+'</div>'+
 '<div class="wb-question"><h2>'+key+'　'+item.title+'</h2><p>'+esc(item.q)+'</p></div>'+
 (item.note?'<p class="caseNote">'+esc(item.note)+'　复核卡号 '+item.ids+'</p>':'')+proofGrid(item.items.map((_,i)=>item.first+i))+
 '<p class="muted">'+(key[0]==='N'?'新版留图 26 组，抽查 11 组，关键结论未见明显错误。12 月 27 日截图。N06 仅有答复片段。首轮题干据题单整理，未统计未留存的追问。':'12 月首轮实测。')+'标注时间为截图时刻，按任务环节排列。'+(key==='Q09'?'本题仅留存答复正文。':'')+'点图放大，按左右键切换同一题的截图。</p>'
}
const webProofIds=[0,1,2,3,4,5,6,7,9]
let proofSequence=webProofIds
function openProof(i){
 const group=Object.values(wbCases).find(c=>i>=c.first&&i<c.first+c.items.length)
 proofSequence=group?group.items.map((_,j)=>group.first+j):webProofIds
 showCapture(i)
}
function shiftProof(delta){
 const len=proofSequence.length
 showCapture(proofSequence[(proofSequence.indexOf(shotIndex)+delta+len)%len])
}


function proofButton(i){
 const [file,title,source]=captures[i]
 return '<button class="proof-tile" data-proof="'+i+'"><img loading="lazy" src="'+deckAsset('assets/proof/'+file+'.png')+'" alt=""><strong>'+title+'</strong><small>'+source+'</small></button>'
}
function proofGrid(items){
 return '<div class="proof-grid">'+items.map(proofButton).join('')+'</div>'
}
function proofFor(key){
 const items=({U47:[0,1,2,3],U49:[4,5,6,7],H12:[2,3],H18:[5,6],H13:[9]})[key]
 return items?'<h3>实测截图 · 点击放大</h3>'+proofGrid(items):''
}
const viewer=document.createElement('dialog')
viewer.id='proof-view'
viewer.setAttribute('aria-labelledby','proof-title')
viewer.innerHTML='<div><h2 id="proof-title"></h2><button type="button" class="close" aria-label="关闭截图" autofocus>×</button></div><div class="proof-scroll"><button type="button" aria-label="放大或缩小截图" aria-pressed="false"><img></button></div><div class="proof-foot"><button class="outline" data-step="-1" aria-label="上一张截图">←</button><div aria-live="polite"><b></b><p></p></div><button class="outline" data-step="1" aria-label="下一张截图">→</button></div>'
document.body.append(viewer)
let shotIndex=0
function showCapture(i){
 shotIndex=(i+captures.length)%captures.length
 const [file,title,source,note]=captures[shotIndex]
 viewer.querySelector('h2').textContent=title
 viewer.querySelector('b').textContent=formatCount(proofSequence.indexOf(shotIndex)+1)+' / '+formatCount(proofSequence.length)+'　'+source
 viewer.querySelector('p').textContent=note
 const img=viewer.querySelector('img')
 img.src=deckAsset('assets/proof/'+file+'.png')
 img.alt=title+'。'+note
 img.parentElement.setAttribute('aria-pressed','false')
 img.parentElement.dataset.kind=file
 if(!viewer.open)viewer.showModal()
 viewer.querySelector('.proof-scroll').scrollTo(0,0)
}
viewer.querySelector('.close').onclick=()=>viewer.close()
viewer.querySelector('.proof-scroll button').onclick=e=>{
 const b=e.currentTarget
 const box=b.getBoundingClientRect(),pane=b.parentElement
 const x=e.detail?(e.clientX-box.left)/box.width:.5
 const y=e.detail?(e.clientY-box.top)/box.height:.5
 const zoom=b.getAttribute('aria-pressed')!=='true'
 b.setAttribute('aria-pressed',String(zoom))
 pane.scrollTo(zoom?x*b.offsetWidth-pane.clientWidth/2:0,zoom?y*b.offsetHeight-pane.clientHeight/2:0)
}
viewer.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>shiftProof(Number(b.dataset.step)))
viewer.addEventListener('keydown',e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();e.stopPropagation();shiftProof(e.key==='ArrowRight'?1:-1)
 }
})
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-proof]')
 if(button)openProof(+button.dataset.proof)
})


const tabs=['公开提问','交通答疑','官方统计','知识卡','参考原文','模型与分工','实测截图']
const modelTab=tabs.indexOf('模型与分工'),proofTab=tabs.indexOf('实测截图')
const descriptions=['截至 2026 年 12 月 23 日，共整理 7 个平台的 '+audience.length+' 条公开提问，其中抖音评论 26 条。同一人围绕同一问题的连续追问合并计算。无法确认具体日期的评论保留原帖定位线索。','以珠海公交巴士 2026 年 11 月 27 日发布的专线答疑为准，逐条核对主展区、莲洲和高栏的交通资料。','7 项统计取自金湾区政府及珠海市政府网站。参观人次、乘车人次与商品推出量分别统计。','31 张知识卡按展后查询、展期回顾、飞行计划和现场报道整理，各卡保留对应出处。','票务与交通规则查主办方、政府和运营方公告，实际表演情况查当天报道。公开评论仅用于识别需求。']
$('#sources').innerHTML=`<section>
 <div class="overline">DATA SOURCES</div>
 <div class="row">
  <h1>数据来源与说明</h1>
  <span class="muted">票务分区核验　2026.12.24</span>
  <a class="textlink source-repo" href="https://github.com/xiaoluuu233-star/qimo-zuoye" target="_blank" rel="noopener">GitHub · 期末作业 ↗</a>
 </div>
 <div class="tabs" role="group" aria-label="数据来源分类">${tabs.map((s,i)=>'<button data-tab="'+i+'">'+s+'</button>').join('')}</div>
 <p id="desc" class="muted"></p><div id="records"></div>
</section>`
function entry(id,title,info,action){
 return '<button class="entry" '+action+'><small>'+esc(id)+'</small><span>'+esc(title)+'</span><em>'+esc(info)+'</em></button>'
}
const aud=a=>entry(a[0],a[5],a[1]+'　'+a[4],'data-id="'+a[0]+'"')
const bus=a=>entry(a[0],a[1]+' · '+a[2],a[3]+' → '+a[10],'data-id="'+a[0]+'"')
function list(n){
 all('.tabs button').forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',String(i===n))})
 $('#desc').hidden=n===modelTab
 if(n===proofTab){
  $('#desc').hidden=true
  $('#records').innerHTML=location.hash.startsWith('#sources/workbuddy')?wbPage():screenTabs(false)+proofGrid(webProofIds)
  return
 }
 if(n===modelTab){
  $('#records').innerHTML=modelView()
  return
 }
 $('#desc').textContent=descriptions[n]
 $('#records').innerHTML=[
 ()=>audience.map(aud),
 ()=>faq.map(bus),
 ()=>official.map(a=>entry(a[0],a[1],a[2]+a[3],'data-id="'+a[0]+'"')),
 ()=>Object.entries(library).map(([id,a])=>entry(id,a.title,({C:'展后查询',H:'展期回顾',P:'飞行计划',E:'现场报道'})[id[0]],'data-card="'+id+'"')),
 ()=>Object.entries(db.sources).filter(([,a])=>a.status===200).map(([id,a])=>'<a class="entry" target="_blank" rel="noopener noreferrer" href="'+esc(a.url)+'"><small>'+id+'</small><span>'+esc(a.published+'　'+a.name)+'</span></a>')
 ][n]().join('')
}
function record(id){
 const a=[...audience,...faq,...official].find(a=>a[0]===id)
 if(id[0]==='U')modal(a[5],'<h3>'+a[1]+'　'+a[2]+'</h3><p>'+esc(a[6])+'</p>'+link(a[7],'查看原帖或评论页')+'<h3>对应知识卡</h3>'+refs(a[9].split('、'))+proofFor(id))
 if(id[0]==='F')modal(a[1]+' · '+a[2],'<h3>补全前 · '+a[3]+'</h3><p>'+a[5]+'</p><h3>补全后 · '+a[10]+'</h3><p>'+a[12]+'</p>'+refs(a[11].split('、'))+'<h3>运营方答疑</h3>'+link(a[8],a[6]))
 if(id[0]==='G')modal(a[1]+'　'+a[2]+a[3],'<p>'+a[4]+'</p><p>适用时间　2026 年第十六届航展及保障工作<br>资料核验　'+a[8]+'</p><h3>发布于 '+a[5]+'</h3>'+link(a[7],a[6]))
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button')
 if(!el)return
 const {tab,id,card:k,theme,check}=el.dataset
 if(tab!==undefined){
  const hash=+tab===proofTab?'#sources/workbuddy/Q12':+tab===modelTab?'#sources/models':'#sources'
  if(location.hash!==hash)history.replaceState(null,'',hash)
  list(+tab)
 }
 if(el.matches('[data-work],[data-expert]'))selectModel(el)
 if(id)record(id)
 if(k)card(k)
 if(check)modal('18 条交通答疑对照',faq.map(bus).join(''))
 if(el.dataset.ticket!==undefined){
  const [title,rows]=ticketGroups[+el.dataset.ticket]
  modal(title+' · '+rows.length+' 条',rows.map(a=>'<h3>'+a[0]+'　'+esc(a[1])+'</h3><p>'+esc(a[5])+'</p><p>'+esc(a[6])+'</p>'+link(a[7],'查看原帖或评论页')).join(''))
 }
 if(theme!==undefined){
  let t=counts[+theme][0]
  modal(t,audience.filter(a=>a[4]===t).map(aud).join(''))
 }
})
topics();list(0)
// The deferred chat script fills the status panel before the first #ask paint.
if(location.hash==='#ask')document.addEventListener('DOMContentLoaded',()=>showPage(),{once:true})
else showPage()
// Fetch the second home picture once the first view is complete, so turning is instant.
if(!$('#home').hidden)window.addEventListener('load',()=>setTimeout(()=>warm('assets/1699.webp'),1200),{once:true})
