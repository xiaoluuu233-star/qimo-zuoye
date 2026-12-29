// Only the whole show's geography is constrained here. A hall, a ticket
// category or a particular day may legitimately cover fewer locations.
globalThis.AirshowZones=(()=>{
 const clean=s=>String(s||'').normalize('NFKC').replace(/[\s，。！？、?!,]/g,'')
 const otherEdition=/20(?!26)\d\d|(?:上|下)一?届|往届|下次|去年|明年|第(?!16届|十六届)[零一二三四五六七八九十百\d]+届/
 const subset=/展台|展厅|馆内|号馆|展馆里|展馆内|主展区(?:内|里|有|共|分)|专区|航天局|展商|机场航站楼|(?:哪些|多少|几个)(?:个)?(?:展示?区)(?:能|可|要|需|收|免|开放|有|在|售|卖|提供)|收费展区|免费展区|售票展区|购票展区|(?:几|多少)个展区的(?:票|专线)|一天能|同一天|单日|同时开放|\d+[日号]|不算高栏|除去|除了|不包括|票|价|钱|费|专线|公交|怎么|如何|交通|停车|预约|几点|时间|哪天|人次|多少人|入场|区别|安排|攻略|推荐|多远/
 const inventory=/(?:几|多少|哪些|哪几|两|二|2|3|三)(?:大|个|处)?展示?区|展示?区(?:一共|总共|共有|有|分为|都|分别|到底|总数|数量|是|为|共)*(?:几[个处]|多少|哪几|哪些|[两二三23]个)|一展三区|展区(?:总数|数量|名单|布局)|分几个区/
 const gaolan=/^(?:那|还有|不是还有|还有个|还有一个)?高栏(?:港)?(?:海上装备|海上)?(?:展示?区)?(?:呢|吗|算吗|算不算|不算吗|也算吗|算展区吗|不算展区吗|不是展区吗)?$/
 function classify(question,history=[],goal=''){
  const q=clean(question),prev=clean(history.at(-1)?.q)
  if(otherEdition.test(q)||subset.test(q))return ''
  const fresh=/2026|十六届|16届|本届|这届|^26(?:年|珠海|中国|航展)/.test(q)
  if(!fresh&&(otherEdition.test(goal)||otherEdition.test(prev)&&!/珠海航展|中国航展/.test(q)))return ''
  if(gaolan.test(q))return inventory.test(prev)&&!otherEdition.test(prev)&&!subset.test(prev)?'follow':'gaolan'
  if(inventory.test(q))return 'overview'
  if(/^(?:那|所以|到底|一共|总共|分别|是|有)*(?:几个|哪些|哪几个|多少个)(?:呢|啊|吗)?$/.test(q)&&/展区/.test(prev)&&!subset.test(prev))return 'overview'
  return !subset.test(clean(goal))&&inventory.test(clean(goal))&&/展区|展示区|航展|航站/.test(q)?'overview':''
 }
 const fact='第十六届中国航展共有 3 个展区，分别为珠海国际航展中心主展区、莲洲无人装备展示区和高栏海上装备展示区。'
 // text: the lines about to be shown. sources: bodies of the cards they cite.
 function conflict(kind,text,sources){
  if(!kind)return false
  const lines=text.split(/\n+/).map(clean)
  const count=/[2-9两二三四五六七八九](?:个|大|处)展示?区/
  if(lines.some(l=>/高栏.{0,12}(?:不属于|不算|不是|不在)|(?:不包括|不含|不包含).{0,8}高栏/.test(l)||count.test(l)&&otherEdition.test(l)))return true
  // "并非两个展区" corrects the user, it does not claim two.
  if(lines.some(l=>/[24-9两二四五六七八九](?:个|大|处)展示?区/.test(l.replace(/(?:不止|不只|不是|并非|而非)(?:只有|仅有|有)?[2两二](?:个|大|处)展示?区/g,''))))return true
  if(kind==='gaolan')return false
  const all=lines.join('')
  return !/[3三](?:个|大|处)展示?区|一展三区/.test(all)||!['主展区','莲洲','高栏'].every(n=>all.includes(n))||
   !sources.some(s=>/一展三区/.test(s)&&/莲洲/.test(s)&&/高栏/.test(s))
 }
 return {classify,conflict,fact}
})()
