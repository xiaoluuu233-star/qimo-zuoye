const agents={understand:'问题理解',router:'总调度',web:'联网检索',ticket:'票务专家',transit:'交通专家',visit:'观展专家',travel:'文旅专家',merge:'综合回答',verify:'事实核查',audit:'证据检查'}
const labels={idle:'待命',pending:'待调度',running:'执行中',done:'已完成',skipped:'未调用',failed:'失败',interrupted:'已中断',offline:'未调用'}
const messages={rate:'请求频繁',quota:'云端额度或流量受限',timeout:'在线响应超时',format:'返回内容未通过校验',unavailable:'在线服务不可用',offline:'网络已断开'}
if(location.origin==='http://127.0.0.1:8793'){
  const upgrade=document.createElement('a')
  upgrade.className='textlink'
  upgrade.href='http://127.0.0.1:8794/#ask'
  upgrade.textContent='当前是旧版服务，打开支持联网检索的新版问答 →'
  $('#query').before(upgrade)
}
const fileMode=location.protocol==='file:'
let manual=fileMode,active=null,historyTurns=[],states={},began={},looped=false
const timerText=ms=>(ms/1000).toFixed(1)+' 秒'
function agentRows(state){
  states={};looped=false
  $('#agents').innerHTML=AgentTree.markup(agents)
  for(const id of Object.keys(agents))paint({id,state})
  fold(state==='pending')
  $('#progress').hidden=state==='offline'&&manual
  $('#runtime').textContent=''
  $('#outcome').textContent=state==='offline'?'本地知识库 · 31 张知识卡':''
}
function paint({id,state,ms,ids}){
  if(!Object.hasOwn(agents,id)||!Object.hasOwn(labels,state))return
  const row=$('[data-agent="'+id+'"]')
  states[id]=state
  row.dataset.state=state
  if(state==='running')began[id]=performance.now()
  row.querySelector('.time').textContent=['idle','pending','running'].includes(state)?'':state==='done'&&typeof ms==='number'?timerText(ms):labels[state]
  row.querySelector('title').textContent=agents[id]+' · '+labels[state]+(ids?.length?' · 检索资料　'+ids.join('、'):'')
  connect()
}
function connect(){
  $('#loop').classList.toggle('on',looped)
  for(const el of all('#tree .edge'))el.dataset.state=AgentTree.edgeState(states,el.dataset.from,el.dataset.to,looped)
}
// The tree is tall: on narrow screens it opens only while the agents work.
const wide=matchMedia('(min-width:961px)')
function fold(open){$('#agentBox').open=open||wide.matches}
wide.onchange=()=>fold(!!active)
function switchMode(local){
  if(active)return
  manual=local
  $('#privacy').hidden=local
  groups[0][5]=local?'下一届航展什么时候举行？':'从广州带孩子看展，怎么返程、去哪体验值机？'
  groups[2][1]=local?'可以开车到展馆门口吗？':'全网搜索本届航展展出的月壤来自哪些任务？'
  groups[2][0]=local?'航展现场能买票吗？':'联网查一下，第十六届航展签约金额是多少？'
  topics()
  $('#auto').setAttribute('aria-pressed',!manual)
  $('#local').setAttribute('aria-pressed',manual)
  agentRows(local?'offline':'idle')
  resetChat()
}
function resetChat(){
  if(active)return
  $('#result').replaceChildren()
  $('#chatTools').hidden=true
  input.value=''
  historyTurns=[]
  agentRows(manual?'offline':'idle')
}
function begin(q){
  $('#chatTools').hidden=false
  if(document.activeElement?.closest('#topics,#query button'))input.focus({preventScroll:true})
  const box=document.createElement('div')
  box.className='turn'
  box.innerHTML='<h2>'+esc(q)+'</h2><div class="response" role="status">正在查询…</div>'
  $('#result').prepend(box)
  while($('#result').children.length>8)$('#result').lastElementChild.remove()
  return box.querySelector('.response')
}
function showReply(el,reply,source){
  const ids=reply?.ids?.filter(id=>Object.hasOwn(library,id)||official.some(a=>a[0]===id))||[]
  const web=(reply?.links||[]).filter(d=>/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}\//i.test(d.url))
  const external=web.length?'<div class="webRefs">'+web.map(d=>link(d.url,[d.id,d.source,d.kind,d.host,d.title,d.date].filter(Boolean).join(' · '))).join('')+'</div>':''
  const note=reply?.webReason==='forbidden'?'按要求未搜索网页':reply?.webReason==='sufficient'?'知识库证据充分，未搜索网页':{empty:'已联网检索，未找到可补充的依据',unavailable:'已尝试联网，检索失败',matched:web.length?'已引用联网资料':'已联网检索，网页内容未用于结论'}[reply?.webState]
  const links=ids.filter(k=>k.startsWith('G')).map(id=>'<button data-id="'+id+'">'+id+' · '+esc(official.find(a=>a[0]===id)[1])+' ↗</button>').join('')
  el.innerHTML='<p class="answer">'+esc(reply?.copy||'现有资料无法确认这个问题。').replaceAll('\n','<br>')+'</p>'+
    (ids.length?refs(ids.filter(id=>!id.startsWith('G'))).replace('</div>',links+'</div>'):external?'':'<a class="textlink" href="#sources">查看数据来源 →</a>')+external+
    '<div class="replyFrom">'+esc([source,note].filter(Boolean).join(' · '))+'</div>'
}
function localReply(el,q,reason){
  const a=answer(q,historyTurns)
  historyTurns=[...historyTurns,{q,a:a?.copy||""}].slice(-2)
  const searchNote=states.web==='failed'?' · 已尝试联网，检索失败':states.web==='done'?' · 已执行检索，在线回答中断':states.web==='interrupted'?' · 联网检索中断':''
  const source=reason?reason+searchNote+' · 已切换离线问答':'离线问答'
  showReply(el,a,source)
  if(a?.follow?.length){
    const block=document.createElement('div')
    block.className='splitFollow'
    for (const next of a.follow){
      const button=document.createElement('button')
      button.textContent=next
      button.onclick=()=>submit(next)
      block.append(button)
    }
    el.append(block)
  }
  if(!a?.ids?.length&&!globalThis.PublicVisitScope?.blocked(q,historyTurns)){
    const norm=t=>t.normalize('NFKC').replace(/[？?。！!\s]/g,'')
    const entry=audience.find(row=>norm(row[5])===norm(q))
    if(entry)el.insertAdjacentHTML('beforeend','<p>这条提问已收录于 '+entry[0]+'。可另查相关知识卡，卡片仅供核对。</p>'+refs(entry[9].split('、')))
  }
  $('#outcome').textContent=source
}
function inactive(){
  for(const [id,state] of Object.entries(states)){
    if(state==='running'||state==='pending')paint({id,state:state==='running'?'interrupted':'skipped'})
  }
}
async function online(q,signal,el){
  const response=await fetch('/api/ask',{method:'POST',signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,history:historyTurns.slice(-2)})})
  if(!response.ok||!response.headers.get('content-type')?.includes('application/x-ndjson'))throw Error(response.status===429?'rate':'unavailable')
  const reader=response.body.getReader(),decoder=new TextDecoder()
  let buf=''
  for(;;){
    const {value,done}=await reader.read()
    if(done)throw Error('unavailable')
    buf+=decoder.decode(value,{stream:true})
    let pos
    while((pos=buf.indexOf('\n'))>=0){
      const event=JSON.parse(buf.slice(0,pos));buf=buf.slice(pos+1)
      if(event.type==='route'){
        el.textContent='正在核对「'+event.goal+'」'+(event.web?'，并检索公开资料…':'…')
      }
      if(event.type==='search'){
        looped=event.reason==='audit'
        el.textContent=event.reason==='audit'?'核查发现证据不足，正在补搜公开资料…':'正在检索公开资料…'
      }
      if(event.type==='agent'){
        paint(event)
        const running=Object.keys(agents).filter(k=>states[k]==='running')
        $('#outcome').textContent=running.length?(running.length>1?running.length+' 项任务并行查询':agents[running[0]]+'执行中'):''
      }
      if(event.type==='answer')return event
      if(event.type==='error')throw Error(event.code)
    }
  }
}
function busy(yes){
  $('#stopChat').hidden=!yes
  for(const b of all('#clearChat,#auto,#local,#query button,#topics button,#change'))b.disabled=yes
  $('#auto').disabled=yes||fileMode
  $('#query').setAttribute('aria-busy',yes)
  $('#query button').firstChild.nodeValue=yes?'查询中 ':'提问 '
}
async function submit(q){
  if(active||!q.trim())return
  const el=begin(q)
  input.value=''
  window.scrollTo(0,0)
  if(globalThis.PublicVisitScope?.blocked(q,historyTurns)){
    agentRows('offline')
    showReply(el,{ids:[],copy:PublicVisitScope.refusal},'服务范围 · 未联网')
    $('#outcome').textContent='超出服务范围，未联网'
    return
  }
  if(manual||!navigator.onLine){
    agentRows('offline')
    localReply(el,q,manual?'':'网络已断开')
    return
  }
  el.textContent='正在理解你的问题…'
  active=new AbortController()
  busy(true)
  agentRows('pending')
  $('#outcome').textContent='正在连接'
  const start=performance.now()
  const timer=setInterval(()=>{
    const now=performance.now()
    $('#runtime').textContent=timerText(now-start)
    for(const id of Object.keys(agents))if(states[id]==='running')$('[data-agent="'+id+'"] .time').textContent=timerText(now-began[id])
  },200)
  const deadline=setTimeout(()=>active?.abort('timeout'),118000)
  try{
    const reply=await online(q,active.signal,el)
    const label=reply.source==='clarify'?'需补充信息':['outside','restricted'].includes(reply.source)?'服务范围':reply.links?.length?'模型理解 · 联网核查':reply.ids.length?'模型理解 · 知识库':'在线协作'
    showReply(el,reply,label+(reply.repaired&&reply.ids.length?' · 仅保留有依据的部分':''))
    if(reply.source!=='restricted')historyTurns.push({q,a:reply.copy})
    historyTurns=historyTurns.slice(-2)
    if(states.audit==='pending')paint({id:'audit',state:'skipped'})
    $('#runtime').textContent=reply.ms<100?'少于 0.1 秒':timerText(reply.ms)
    $('#outcome').textContent=Object.values(states).filter(v=>v==='done').length+' 项完成 · '+reply.ids.length+' 条引用'
  }catch(e){
    inactive()
    const code=active.signal.reason||e.message
    if(code==='stop'){
      el.textContent='已停止回答'
      $('#outcome').textContent='已停止'
    }else localReply(el,q,messages[code]||messages.unavailable)
  }finally{
    clearInterval(timer);clearTimeout(deadline)
    active=null;busy(false);fold(false)
  }
}
$('#query').onsubmit=e=>{e.preventDefault();submit(input.value.trim())}
$('#topics').onclick=e=>{if(e.target.matches('button'))submit(e.target.textContent)}
$('#stopChat').onclick=()=>active?.abort('stop')
$('#clearChat').onclick=()=>{resetChat();input.focus()}
$('#auto').onclick=()=>{if(manual)switchMode(false)}
$('#local').onclick=()=>{if(!manual)switchMode(true)}
$('#auto').disabled=fileMode

topics()
switchMode(fileMode)




$('#askPoster').onclick=()=>{
 const q=poster===0?'12月11日的飞行表演有哪些计划与现场记录？':'12月12日飞行表演的原计划和实况有哪些？'
 wall.close()
 if(active)return
 resetChat()
 location.hash='#ask'
 requestAnimationFrame(()=>{input.value=q;input.focus()})
}
