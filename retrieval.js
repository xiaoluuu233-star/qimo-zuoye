// Shared by the Worker, the browser and the standalone offline page.
globalThis.AirshowQuery = (() => {
  const norm = text => text.normalize('NFKC').toLowerCase().replace(/[\s，。？、?,！!]/g,'')
  const future = /下一?届|下次航展|第?(十七|17)届|2028/
  const free = /免费|免(?:门|入场)?票|白看|白逛|要不要买票|要买门票吗|不需要买票|不想买(门|展)?票|不买(门|展)票|不购票|要钱吗|要不要钱|不花一分钱|不要票|不收门票|不用(买|购|花|付|掏|给|收)|不[用需]?花钱|不[用需]?要钱|唔使钱|唔洗钱|唔使买飞|唔洗买飞|不要门票|不用门票|没(有)?(买|购)?(门|展)?票|无票|零元|(?:^|\D)0元|白嫖|不收费|不掏钱|不收钱|免预约/
  const outside = /外围|场外|展馆外|展区外|园区外|外[面边].*看|野生机位|蹭看|蹭航展|蹭飞机|围栏外|场边|野外.*看|金海东路/
  const air = /航展|看展|观展|展区|主会场|进场|入场|看飞机|看飞行|飞行表演|登舰|高栏|莲洲|航空展|看军舰|看大飞机/
  const topics = [
    [/高栏|登舰|看军舰|看船|上舰|海上展区/,'高栏'],
    [/莲[洲州]|无人装备/,'莲洲'],
    [/主展区|主场馆|主会场/,'主展区'],
    [/c919|大飞机模拟|模拟机|商飞/,'C919'],
    [/模拟值机|登机牌/,'模拟值机'],
    [/跨市|跨城|广州|深圳/,'跨市专线'],
    [/嘉年华|中心湖/,'金湾嘉年华']
  ]
  const expansions = [
    [/登船|上船|上舰|看军舰|看军船|看战舰|军舰参观/,'登舰 高栏'],
    [/行李|存包|存东西|放箱子|存箱子/,'寄存'],
    [/返程|回家|怎么回|散场怎么走|回去/,'返程 换乘'],
    [/坐高铁|轻轨|坐火车/,'珠机城际'],
    [/外国人|老外|外籍/,'外国护照 实名购票'],
    [/小朋友|娃儿|带娃|小孩/,'儿童 亲子'],
    [/值机|登机牌|办登机/,'模拟值机'],
    [/开飞机|驾驶舱|开大飞机|驾驶飞机|飞机模拟器/,'C919 模拟机'],
    [/晚上.*玩|夜市|夜游/,'金湾 嘉年华'],
    [/人多吗|多少人来|来了多少人|多少人去|几万人|参观人数/,'参观人次'],
    [/票多少钱|票多贵|票贵吗|票多少米|门票几钱|票要多少|门票贵不贵/,'门票 票价'],
    [/外面看|场外|外围|机位/,'金海东路 外围观看'],
    [/私家车|自驾|开车/,'机动车 通行'],
    [/随便进|直接进|直接去|用预约|要约吗/,'入场 预约']
  ]
  function understand(question,history=[]) {
    const raw=norm(question).replace(/^(?:我)?(?:不是(?:问|想问|说)|不问|别说).{1,45}?(?:而是(?:问|想问)?|我(?:想问|是问)|只问|是问|想问)(?=.{2})/,'')
    const last=history.at(-1)
    const prev=norm(last?.q||'')
    const reply=norm(last?.a||'')
    let subject=''
    const follow= /^(那|它|这里|那里|这个|那边|怎么|还|能|要|可以|小孩|孩子|普通观众|有没|现在|需要|得|多少钱|免费|直接|预约|进去|回去|返程|上去|在哪|几号|票价|几点|具体|如果|坐什么|也|是|什么时候)/.test(raw)
    const newTarget=/门票|车票|展票|专线|巴士|大巴|公交|城际|返程|车站|珠海站|寄存|景点|景区|公园|博物馆|中心湖|安检|展馆|旅游|展后|去哪|场外|停车|机场|表演|值机|退票|餐厅|商场|日月贝|长隆/.test(raw)
    if(last && follow && (!newTarget||/^(那)?(能|可以|要)?(买)?门票(多少钱|呢|吗)$/.test(raw)) && !future.test(raw) && !topics.some(([r])=>r.test(raw)) && !/航展|停车|酒店|天气|厕所|餐饮/.test(raw)){
      if(future.test(prev)&&/时间|几月|举办|票|价|钱|预约|免费|公众日|日期|哪天|开售/.test(raw)) subject='下一届'
      else if(/上船|抽签|预约|上舰|直接去|直接进/.test(raw)&&/高栏/.test(reply)) subject='高栏'
      else {
        const mentioned=topics.filter(([r])=>r.test(prev))
        const choices=mentioned.length?mentioned:topics.filter(([r])=>r.test(reply))
        if(choices.length===1)subject=choices[0][1]
      }
    }
    if(future.test(prev)&&follow&&/^(那|还|要|几|多少|票价|门票|可以|能).*(门票|票价|开售|多少钱|几月|公众日|免票)/.test(raw)&&!/本届|这届|十六届|2026|景点|公交|专线|机场|长隆|日月贝/.test(raw))subject='下一届'
    if(last&&/^(那|后来|之后|是|都|每场|按计划)/.test(raw)&&/下雨|表演|取消|按计划|每场|恢复/.test(raw)&&/11[日号].*表演/.test(prev)&&!/[0-9]/.test(raw))subject='12月11日飞行表演'
    const q=norm(subject+raw)
    const next=future.test(q)
    const expanded=expansions.filter(([r])=>r.test(q)).map(([,words])=>words)
    const freeVisit=!/有没有票|还有没有|余票|库存|没票了|没抢到|售罄|没买到/.test(q) && free.test(q) && (air.test(q)||outside.test(q)||/能看|可以看|场馆|机位|门票|免票|儿童|小孩|白嫖|不要钱|不花钱|哪.*(免费|不要钱)$|^哪里可以免费看$|免费的地方|免费(看|逛)$|免费(参观|进去|入内)/.test(q)||/^(免费吗|要钱吗|要不要钱|不花钱可以吗)$/.test(q))
      && !/停车|存包|寄存|住宿|酒店|接驳|摆渡|车费|专线|公交|大巴|停车场|餐饮|门店|wifi|送票|免费餐|领取|免费领|免费送|值机体验|模拟机|c919|免费水|博物馆|景区|动物园|电影|音乐会|演唱会|公园|嘉年华|夜市|小吃|餐厅|看球|篮球|足球|游戏/.test(q)
    if(freeVisit) expanded.push('免费开放 线上预约 门票 观展')
    if(next) expanded.push('第十七届 2028')
    return {raw,q,subject,next,freeVisit,prev,reply,defer:needsReview(q,next),expanded:[q,...new Set(expanded)].join(' ')}
  }

  // A word that names a topic does not identify the requested fact. Defer
  // restricted questions and competing objects to the existing semantic router.
  function needsReview(q,next){
    const fare=/打车|出租车?|网约车|油费|车费|路费|船票|车票|飞机票|机票|高铁票|酒店|餐厅|餐饮|商品|套票/.test(q.replace(/动态(?:演示|展示|区)?套票/g,'动态票'))
    const transit=/怎么[去走到回坐]|如何[去到回]|换乘|返程|接驳|公交|巴士|专线|乘车|摆渡|大巴|城际|交通|坐车/.test(q)
    const admission=/入场|门票|优惠票|普通票|购票|买票|放票|免票|票价/.test(q)
    const weather=/下雨|降雨|天气/.test(q)
    const show=/飞行|表演|停飞|飞机秀/.test(q)
    const amount=/多少[人辆]|人次|客流|观众数量|参观人数/.test(q)
    const price=/票价|价格|免费|收费|多少钱|多少元|免票|要钱|贵吗/.test(q)
    if(/不是问|不想问|别推荐|不考虑|不想去|不去(?:金湾|香洲|横琴|高栏|主展区|长隆)|不要推荐|排除|除了|不要.*(?:景点|行程|专线|海边|门票)|只想|只问|而非/.test(q))return true
    if(/退票|退[款改费]|能退|单独退|丢失|遗失|改签|预约失败|取消预约|审核|发票|补票|领票|赠票|送票|领.*门票|免费领|优惠券|免费送/.test(q))return true
    if(/(?:飞行|表演).*(?:免费|门票)|(?:免费|门票).*表演/.test(q)&&/1[123][日号]/.test(q))return true
    if(/(机场|航班|航司).*(值机|登机牌)/.test(q)&&!/模拟|体验|展台/.test(q))return true
    if(/展后|结束|闭幕/.test(q)&&/几点|什么时候|哪天|几号|时间/.test(q)&&!/嘉年华|航展(?:什么时候结束|哪天闭幕)$/.test(q))return true
    if(/门票|买票|价格|票价/.test(q)&&/包含|包括|优惠资格|条件|打折|车站|费用|餐|航班|行李|多少钱.*(怎么|哪|预约|要)/.test(q))return true
    if(/展馆内|展区内|场内|展台/.test(q)&&/免费|不要钱|体验|赠品|怎么领|几点|哪里玩/.test(q))return true
    if(/公交|专线|跨市|跨城|车票|乘车/.test(q)&&/为什么|坐错|发车|来得及|车站|出发|赶上|多长|时刻|多远|如何买|怎么买|在哪里?买|怎么订|哪里订|收费|能退|资格|换站/.test(q))return true
    if(/身份|证件|预约|入场|通行/.test(q)&&/还要|还需要|条件|凭什么|材料|哪些|怎么|如何|次数|多次|重复|再次/.test(q))return true
    if(/(?:嘉年华|夜游|夜市|酒店|场馆|景区|博物馆|公园|餐饮|接机|演出|打印|领水|饮料|饮用水|充电|设备|纪念品|赠品|礼物|讲解|导览|展品|停车场).*(?:票价|多少钱|能去|免费|在哪)|免费.*(?:礼物|讲解|导览|领水|纪念品|赠品|充电|饮用水|领取)/.test(q))return true
    if(next&&(/本届|这届|第十六届|2026|上届|对比|比较|门票.*(?:包含|退)|住宿|天气/.test(q)||transit||show))return true
    if(/珠海站/.test(q)&&/主展区|航展中心/.test(q)){
      const back=/回珠海站|返程|(?:主展区|航展中心).*(?:到|回|去)珠海站|去珠海站.*从/.test(q)
      if(back||/打车|网约车|出租|步行多久|走路|要多久|耗时|自驾|骑车|开车|坐公交|坐大巴|公交车|多少公里|车费|多远|能否|能不能/.test(q))return true
    }
    if(/(?:现在|今天|目前).*(?:当时|原来|以前|曾经)|(?:当时|原来|以前|曾经).*(?:现在|今天|目前)/.test(q))return true
    if(/专线|交通|巴士|公交|站台|换乘/.test(q)&&/现在|今天|目前/.test(q)&&/大巴|公交|方向|几路|公交站|珠海站/.test(q)&&!/航展专线/.test(q))return true
    if(/主展区|航展|展区/.test(q)&&/怎么预约|怎么换票|在哪买票|去哪买票|购票入口/.test(q)&&!/结束后|展后|闭幕后/.test(q))return true
    if(/主展区|展馆|场馆|航展/.test(q)&&/怎么停车|怎么开车|哪个停车场|怎么走|停车费|停车多少钱/.test(q)&&!/珠海站/.test(q))return true
    if(/游玩|去哪玩|去哪儿玩|去哪里玩/.test(q)&&/停车|票价|怎么坐|票多少钱|多远|打车|接驳/.test(q))return true
    if(fare&&(price||admission||/预约|返程|参观/.test(q)))return true
    if((transit||/停车|限行|通行|自驾/.test(q))&&(admission||weather||show||/预约|免费(?!停车)|怎么去.*停车|停车.*怎么去/.test(q)))return true
    if(/专线|公交|大巴|摆渡/.test(q)&&/孩子|儿童|小孩|老人|监护|年龄|身高|单程|几号门|几点|末班|多少钱/.test(q))return true
    if(weather&&!show&&!/天气预报/.test(q))return true
    if(show&&!free.test(q)&&(/(?:11|12)[日号]?(?:和|及|至|到|跟|或|-|~|、)?(?:12月)?1[23][日号]|(?:1[123][日号]).*1[123][日号]|嘉年华|音乐|演出|民航|门票|值机|展馆|模拟机|一天|地点|位置|在哪|观看点|时长|多久|几次|哪[些个]队/.test(q)||/20(?!26)\d\d年/.test(q)))return true
    if(amount&&/每天|一天|当日|单日|某天|累计.*哪天|首日|公众日|12月\d|孩子|儿童|排队|限流|上限|容量|能坐|承载|最多|预约|报名|工作人员|登舰|高栏|莲洲|一辆|几辆/.test(q))return true
    if(/儿童|孩子|带娃|小孩|学生|老人|身高|岁/.test(q)&&/价格|多少钱|多少元|买票|要票|票价|预约|带什么|能带|带水|证件/.test(q))return true
    if(/c919|模拟机|模拟值机|登机牌/.test(q)&&/预约|排队|票价|费用|订票|限龄|多大|身高|在哪买|多长|哪里生产|哪里制造|要钱|免费|取消/.test(q))return true
    if(/高栏|登舰|莲洲/.test(q)&&/怎么预约|如何预约|预约入口|预约时间|哪[里儿]预约|多久|几点|需要什么|证件|年龄|名额|概率|中签率/.test(q))return true
    if(/航展中心|展馆|场馆/.test(q)&&/现在|今天|平时|展后|非展期|结束后/.test(q)&&/开放|参观|游览|开门|开馆/.test(q)&&!/入场票|凭票/.test(q))return true
    if(/停车/.test(q)&&!/珠海机场|机场停车|gtc|p5/.test(q)&&/金湾|展馆|航展|主展区/.test(q))return true
    if(/航展|主展区/.test(q)&&/厕所|卫生间|安检|洗手间|充电|餐厅|行李|寄存|住宿|酒店|无障碍|轮椅|自拍杆|带水|宠物|排队|问路/.test(q))return true
    if(/怎么去|怎么走|如何去|怎么到|从哪|坐什么|怎么坐/.test(q)&&/主展区|展馆|航展|高栏|莲洲/.test(q)&&!/珠海站|跨市.*返程/.test(q))return true
    if(/比较|对比|另外|同时|顺便|以及|还有哪些|还有什么|分别|又想|还想|然后/.test(q)&&!amount)return true
    if(/(?:哪里|哪儿|去哪|在哪).*(?:免费|买票|预约)/.test(q)&&/车|寄存|看电影|吃饭|咖啡|酒店|领|饮水|接水|休息/.test(q))return true
    return false
  }

  // Disambiguate admission, ticket exemptions, roadside viewing and bus fares.
  function admission(info){
    const {q,next,freeVisit}=info
    if(info.defer || next || (!freeVisit && !(outside.test(q)&&/看|机位|观展/.test(q))))return null
    const rows=[]
    const add=(id,text)=>rows.push([id,text])
    const gaolan='2026 年免费开放的是高栏海上装备展示区，地点在珠海国际货柜码头（高栏）。12 月 7 至 11 日开放，须提前线上预约，登舰还要另行抽签。该展期已结束。'
    const main='主展区当时需购票，普通个人票 600 元，优惠票 400 元。'
    const perimeter='如果想在外围看飞行表演，现有资料无法确认免费观赏点。展期金海东路英表码头以东、安基路口以西路段限行，无票且无其他通行资格者不能步行穿过。'
    if(/儿童|孩子|小孩|宝宝|小朋友|老人|学生|军人|残疾|岁|身高/.test(q)&&!/哪.*(免费|不要钱)|免费.*哪|带.*(孩子|小孩|宝宝|小朋友).*看/.test(q)){
      if(/高栏|海上展区/.test(q))add('H17',gaolan)
      add('H12','现有资料无法确认这类观众有单独的免票资格。需按对应展区、日期和票种核对入场条款，优惠票不等于免票。')
    }else if(/高栏|海上展区|登舰/.test(q)&&!/主展区|莲洲/.test(q))add('H17',gaolan)
    else if(/莲[洲州]|无人装备/.test(q)&&!/主展区|高栏/.test(q))add('H16','莲洲展区当时不免费，个人门票 100 元，专线车票另购。2026 年 12 月 8 至 10 日的展期已结束。')
    else if(/主展区|主场馆|主会场/.test(q)&&!/高栏|莲洲/.test(q))add('H18',main+'本届已闭幕。')
    else if(outside.test(q)||/飞行表演|飞机表演|看(?:到)?飞机|飞机秀|看战机|看飞行/.test(q)){
      add('H08',perimeter)
      if(freeVisit)add('H17',gaolan+'这里的免费政策指海上展区入场，不能据此确认能看到飞行表演。')
    }else{
      add('H17',gaolan)
      add('H18',main)
      if(/三个展区|哪些展区|各展区|莲洲/.test(q))add('H16','莲洲展区个人票 100 元。')
      else add('H08',perimeter)
    }
    return {ids:rows.map(([id])=>id),copy:rows.map(([id,text])=>text+' ['+id+']').join('\n')}
  }
  // Match the object of the question before interpreting time words or "能去".
  const spots=/金湾艺术中心|金湾中心湖|中心湖|情侣路|珠海渔女|城市阳台|香炉湾|日月贝|珠海大剧院|北山村|长隆海洋王国|长隆|横琴文化艺术中心|珠海博物馆|爱情邮局|景山公园|海滨公园|圆明新园|外伶仃岛|东澳岛|桂山岛/g
  const afterShow=/展后|航展完了|展会?结束了|观展结束|航展散了|展会?结束[之以]?后|看完(?:了)?(?:航展|展|飞行表演)|逛完(?:了)?(?:航展|展)|观展后|散场|闭幕[之以]?后|航展(?:已经|已)?结束了/
  function outing({raw,prev='',reply=''},explicit){
    const locations=text=>[...new Set(text.match(spots)||[])]
    const named=locations(raw)
    const previous=locations(prev).length?locations(prev):locations(reply)
    const after=afterShow.test(raw)
    const follow=/^(那|它|这|还|可以|有|能|今天|明天|现在|几点|要|免费|开放|怎么|带娃|孩子)/.test(raw)
    const prior=follow&&previous.length&&!/航展|展馆|展区|进场|登舰|展票|嘉年华|专线|公交|机场|高栏|莲洲|模拟机|停车/.test(raw)
    const state=/演出|音乐会|场次|开放|营业|开门|开馆|闭馆|关门|几点|开到|预约|要票|门票|票价|收费|免费|优惠|票根|折扣|能进|能去吗|能去么|能不能去|可以去吗|开吗|有演出/.test(raw)
    const returning=/返程|回程|回家|怎么回|如何回|回广州|回深圳|坐车回|去哪[儿里]?(?:坐|搭|乘|换乘|上车)|哪里(?:坐|搭|乘)车/.test(raw)
    const choices=/哪[里儿](?:能|可以)玩|有什么玩的|有什么地方.*玩|有哪些.*适合.*去的地方|哪[里儿]玩|哪[里儿]逛|去哪[儿里]?(?:玩|逛|游|走走|转|打卡|散步|看海|拍照)|哪里(?:好玩|值得去|可以玩|好逛)|有什么好玩|哪些?地方.*(?:去|逛|玩)|景点推荐|推荐.*(?:地方|旅游路线|景点|去处)|(?:周边|附近|珠海|金湾|香洲|横琴).*(?:好玩|去处|逛逛|玩什么|景点|游玩|怎么玩)|旅游推荐|游玩路线|还能玩什么|还有什么去处|想去看海|珠海.*值得去|有没有.*好玩|还有哪.*去|还可以去什么地方/.test(raw)
    const where=/去哪[儿里]?(?:呢|呀|啊|好|比较好|合适|推荐一下)?$/.test(raw)
    const askTrip=(choices&&(!/展馆内|展区内|馆内|场内|航展里|展会上|展台/.test(raw)||after))||((after||/珠海|周边|附近/.test(raw)||previous.length||/航展.*(?:结束|闭幕)/.test(prev)||/航展.*闭幕/.test(reply))&&where)
      ||(after&&/逛逛|玩一玩|玩什么|怎么玩|去处|好玩|景点|哪里玩|哪儿玩|有什么推荐|去哪里好|去哪里转转/.test(raw))
      ||(prior&&/带娃|带孩子|亲子|金湾呢|香洲呢|看海|古巷|其他推荐/.test(raw))
    const entry=/结束了吗|闭幕了吗|进(?:去|场|展区|展馆|馆)|入场|买(?:航展|门)?票|购票|展票|去(?:看)?(?:珠海)?航展|去(?:主展区|展馆|展区|会场)|航展门票|航展还(?:能|可以)去[吗么]?$/.test(raw)
    const clarify=copy=>({ids:[],copy,online:false})
    const transit='展期专线和摆渡已结束。返程请按出发地、目的地和日期查珠海公交巴士或铁路 12306。 [C02]'
    if(!askTrip&&returning&&(after||prior||/航展结束|现在|今天/.test(raw))&&!/当时|展期内|退款|退票|怎么退|单独退|退费/.test(raw)){
      return {ids:['C02'],copy:transit,online:explicit||/班次|末班|余票|几点/.test(raw)}
    }
    if(!askTrip&&!named.length&&/^(那|那边|那里|这里|这个|它|那它|那这里|那那里)?(今天|现在|明天)?(还)?(能去|可以去|开门|开放|开馆|营业|开)(吗|么|呢)?$/.test(raw)&&!previous.length&&!prev)
      return clarify('你想问哪个景点现在是否开放，还是想问航展能否入场？请补充地点。')
    if(!askTrip&&where&&!returning&&!/买票|购票|寄存|坐车|换乘|值机|预约|进场/.test(raw))
      return clarify('你想找珠海游玩的地方、航展入口，还是返程乘车点？')
    if(!askTrip&&(named.length||prior&&previous.length===1)&&/怎么去|如何去|怎么到|坐什么|路线|换乘|怎么走|返程/.test(raw))
      return {ids:['C02'],copy:'请补充出发地点和出行日期。景点接驳须查当天公交或铁路班次，不能沿用展期专线。 [C02]',online:explicit||/今天|明天|当前|现在|从.+到/.test(raw),travel:{place:named[0]||previous[0],live:true}}
    if(!askTrip&&prior&&/怎么去|怎么走|坐什么|怎么到/.test(raw)&&previous.length!==1)return clarify('你想去哪个景点？请补充出发地和目的地。')
    const status=(named.length||prior||/景点|景区/.test(raw))&&state&&!/嘉年华/.test(raw)
    if(!askTrip&&!status)return null
    if(!askTrip&&/^(?:那|之前|上次)?(?:航展|展会)?(?:期间|当时)/.test(raw))return null
    if(askTrip&&/停车|票价|票多少钱|多远|打车|接驳|怎么预约|怎么购票|在哪里购票|退票|退款|几号门|需要什么证件|哪趟|怎么坐车/.test(raw))return null
    const place=named.length===1?named[0]:prior&&previous.length===1?previous[0]:''
    if(!askTrip&&!place)return clarify('想核对哪个景点？请告诉我具体名称和出行日期，我再查开放时间或预约要求。')
    const parts=[],ids=['C04']
    if(askTrip){
      const bay='留在金湾，可以去中心湖边散步，看看金湾艺术中心的建筑。'
      const coast='想看海，可以沿香洲情侣路逛珠海渔女和城市阳台，傍晚去看日月贝。'
      const family='带孩子且有一整天，可以考虑横琴长隆海洋王国。'
      const old='喜欢安静的街巷，可以去北山村走走。'
      const routes=/亲子|孩子|带娃|小朋友/.test(raw)?[family,bay]:/金湾|附近|周边/.test(raw)?[bay]:/香洲|看海|海边/.test(raw)?[coast,old]:/古巷|古村/.test(raw)?[old]:[bay,coast,family]
      parts.push(routes.join('\n')+' [C04]')
    }
    const missing=askTrip&&/室内|下雨|雨天|海岛|露营|美食|夜市|无障碍/.test(raw)
    const live=!!(status||missing||(askTrip&&/票根|优惠|免费|开放|营业|预约|折扣/.test(raw)))
    if(live)parts.push((place?place+'的':'')+(missing?'专项行程还需另查资料。':'当前开放、票价或预约情况尚未核实，请查场地方当日公告，不能沿用航展优惠。')+' [C04]')
    else parts.push('入馆或购票前请核对当天公告。')
    if(returning){parts.push(transit);ids.push('C02')}
    if(askTrip&&entry){parts.push('第十六届航展已闭幕，本届门票不能再用于入场。 [C01]');ids.push('C01')}
    return {ids,copy:parts.join('\n'),online:explicit||live,travel:{place,live}}
  }
  function resolve(info){
    const {q,next,freeVisit}=info
    const explicit=/全网|搜索|联网|上网|网上查|搜一下|检索|查最新|最新公告/.test(q)&&!/不要联网|不联网|仅用知识库/.test(q)
    const fixed=(ids,copy,needs=false)=>({ids:ids.split(' '),copy,online:explicit||needs})
    const current=/现在|目前|今天|明天|这周|当前|当下|现行|最近|实时|最新|展后|结束后|闭幕后|还能|还可以|还在/.test(q)
    const complex=/对比|比较|区别|另外|同时|顺便|以及|还有哪些/.test(q)
    if(/20(?!26|28)\d\d年|第十五届|(?:^|\D)(?:[1-9]|1[01])月1[123]日/.test(q))return null
    if(info.defer&&/不去|不想去|排除|除了|别推荐|不要推荐|不考虑|只想|只问|不是问|而非|不想问/.test(q))return null
    const trip=!next&&outing(info,explicit)
    if(trip)return trip
    if(info.defer)return null
    if(/^(那|那么)?(现在|今天)?(还能|能|可以)去吗$/.test(info.raw)&&/航展.*闭幕/.test(info.reply)&&!info.subject)
      return fixed('C01','第十六届航展已闭幕，本届门票不能再用于入场。 [C01]')
    if(!info.subject&&!info.prev&&/^(?:那|那么)?(?:现在|今天|明天)?(?:要门票吗|门票多少钱|怎么去那里|孩子可以吗|要钱吗|要预约吗|免费吗|能去吗|在哪儿|去哪儿)$/.test(q))
      return {ids:[],copy:'请补充想问的展区、景点或服务名称。',online:false}
    if(!info.subject&&(!info.prev||!topics.some(([r])=>r.test(info.prev)))&&/^(?:那|那么)?(?:能不能|可不可以|可以吗|多少钱|免费吗|怎么去|去哪|几点|怎么预约|要预约吗|要门票吗|能进去吗|孩子呢|在哪|什么时候)$/.test(q))
      return {ids:[],copy:'你想问哪个展区、景点或服务？请补充名称，我再核对。',online:false}
    if(!next&&/^(?:请问)?(?:第十六届|本届|这届)?(?:珠海|中国)?航展(?:已经|现在|到底)?(?:结束了?吗|闭幕了?吗|结束了没|闭幕了没|什么时候结束|哪天闭幕)$/.test(q))return fixed('C01','第十六届中国航展已于 2026 年 12 月 13 日闭幕。 [C01]')
    if(!explicit&&!info.subject&&!/c919|模拟机|值机|展台|商飞|登舰|上舰|飞行器|设备|模型/.test(q)&&/^(那|那么|请问)?(小孩|孩子|小朋友|儿童|我|我们|普通观众)?(也)?(能|可不可以|可以|能不能)(自己|上去|亲自|上机|动手|试着|直接)*(操作|试一试|试试)(吗|么|呢)?$/.test(q)){
      return {copy:'你想问的是 8 号馆的 C919 模拟机，还是 4 号馆的模拟值机？请补充展项名称，我再核对参与条件。',ids:[],online:false}
    }
    if(next&&!complex){
      if(!/日期|时间|举行|举办|哪[天年]|几[月号]|免费|票|多少钱|预约|开售|公众日|能去|入场|何时|几时/.test(q))return null
      const policy=/免费|票|多少钱|预约|开售|公众日|入场/.test(q)
      return fixed('C06','第十七届中国航展预告于 2028 年 11 月 6 至 12 日在珠海举行。'+(policy?'现有资料无法确认下届的公众日、票价、开票日期、免费资格及预约安排，须核对当届公告。':'')+' [C06]',policy||/最新/.test(q))
    }
    if(next)return null
    const day=q.match(/(?:12月|12[-/.])?(11|12|13)(?:日|号|当天|的飞行|$)/)?.[1]
    const flight=/飞行|表演|演出|飞机秀|下雨|降雨|停飞/.test(q)
    if(flight&&/12月(?:0?[1-9]|10)日/.test(q))return fixed('C03','现有公众日记录覆盖 12 月 11 至 13 日，无法据此判断你所问日期的表演实况。 [C03]',true)
    if(day&&flight&&!/(?:[1-9]|1[01])月1[123]日/.test(q.replace('12月',''))&&!/(?:1[12][日号]?至|1[12][日号]?到|11日.*1[23]日|门票|交通|专线|返程|车票|嘉年华|票价|晚上|值机|模拟机)/.test(q)){
      const exact=/按计划|几[时点]|哪一场|每一场|逐场|每场|具体时|按原计划|延迟|准点|哪几场/.test(q)
      const planned=/时刻表|原计划|计划表|节目单/.test(q)
      const answer={
        11:'没有全天取消。2026 年 12 月 11 日的飞行表演受降雨影响一度调整，天气好转后恢复表演。新华社现场照片也记录了当天观众观看飞行表演的情景。',
        12:'12 月 12 日有飞行展示。当天照片记录了飞行表演队从停机坪上空飞过。',
        13:'12 月 13 日有多场特技飞行表演，收官日报道记录了现场情况。'
      }[day]
      return fixed('E'+day+(planned?' P'+day:''),answer+' [E'+day+']'+(exact?' 尚无最终逐场记录，无法核实各场的实际时刻。':'')+(planned?' 12 月 3 日版计划图可在下方查看。 [P'+day+']':''),exact)
    }
    if(complex&&!/人次|客流|多少人/.test(q))return null
    const bus=/公交|乘车|专线|巴士|摆渡|接驳|710路|大巴|城际|出行/.test(q)
    const ticket=/门票|买票|购票|普通票|入场|公众日|票价|开票|放票|免票/.test(q)
    const live=/余票|余位|剩余|最新|实时|下一班|末班|时刻|还在运行|还停靠|还有车|恢复了吗/.test(q)
    if(/人次|多少人|客流|观众数量|参观人数|独立观众/.test(q)&&!/单日|一天|每天|公众日|12月1[123]|排队|当天/.test(q)&&!current){
      if(bus&&/主展区|参观|观众|区别|对比/.test(q))return fixed('G01 G02','展期 7 天，主展区参观量为 55.4 万人次 [G01]，公交集团运送观展客流 53 万余人次 [G02]。两项口径不同，不能相加或当成独立人数。')
      if(bus)return fixed('G02','第十六届航展 7 天，珠海公交集团运送观展客流 53 万余人次。这是乘车人次。 [G02]')
      if(/主展区|参观|观众/.test(q))return fixed('G01','第十六届航展 7 天，主展区累计接待 55.4 万人次，不能换算为独立观众人数。 [G01]')
    }
    if(current&&!/当时|那时|原来|曾经|历史|展期内|航展期间|当年/.test(q)&&/展区|航展|专线|摆渡|登舰|710路|高栏|莲洲|金海东路|停车场|珠海机场|金湾|嘉年华|主会场/.test(q)){
      if(/停车|gtc|p5/.test(q))return fixed('C05 H11','机场公告安排 12 月 14 日零时恢复三天免费停车优惠。P5 和 GTC 当时计划同期解除关闭，今天能否进入、是否有余位仍需查机场当日通知。 [C05] [H11]',true)
      if(/限行|通行|管制|开车|自驾|骑车|步行/.test(q)&&!/怎么|怎么走|路线|多远/.test(q))return fixed('C05','第十六届航展临时管制已于 12 月 13 日到期。当前路况和限行须核对当日交警通告及现场标志。 [C05]',true)
      if(bus&&!ticket)return fixed('C02','第十六届航展已闭幕，展期专线和摆渡安排已结束。普通公交请查珠海公交巴士当日公告，城际列车请查铁路 12306。 [C02]',live||/710路|普通公交|城际/.test(q))
      if(/嘉年华/.test(q))return fixed('C04','本次金湾航展欢乐嘉年华已于 2026 年 12 月 13 日 22:00 结束，原有兑换安排已到期。 [C04]',live)
      if(flight)return fixed('C03','第十六届航展已于 2026 年 12 月 13 日闭幕，原表演计划已结束。 [C03]',live||/天气|其他/.test(q))
      if(ticket||/免费(?:进|看展|参观)|参观|(?:能|可以)去(?:看展|航展|展馆|展区|主会场|吗|么|$)|进(?:去|场|展馆|展区)|登舰|开放/.test(q))return fixed('C01'+(bus?' C02':''),'第十六届航展已于 2026 年 12 月 13 日闭幕，本届入场票已停售，旧票和预约不能用于今天入场。历史订单请向原购票平台查询。 [C01]'+(bus?' 展期专线安排也已结束。 [C02]':''),live)
    }
    if(!freeVisit&&/票|返程|值机|晚上|模拟机|机场|表演/.test(q)&&[ticket,bus,/值机|登机牌/.test(q),/模拟机|c919/.test(q),/嘉年华|晚上/.test(q),flight].filter(Boolean).length>1)return null
    const free=admission(info)
    if(free&&!/怎么去|怎么走|怎么坐|几点|怎么预约|怎么回|交通|乘车/.test(q))return {...free,online:explicit||free.ids.includes('H12')}
    if(!current&&/高栏/.test(q)&&/直接进|直接去|登舰|抽签|上船|预约就/.test(q)&&!bus)return fixed('H17','高栏展区当时免费入场，须提前线上预约。登舰另需抽签，展区预约不能保证登舰。展期已结束。 [H17]')
    if(!current&&!/多少人|跨市|返程|怎么去|排队|时间|票价|停车|几号门|路线|天气|预订/.test(q)){
      if(/c919|模拟机/.test(q)&&/哪.*馆|上去|操作|驾驶|在哪|上机/.test(q)&&!/订单|票|买|价格/.test(q))return fixed('H05','主展区 8 号馆当时展出 C919 模拟机。未核实普通观众或儿童是否都能上机操作。 [H05]')
      if(/模拟值机|体验值机|值机体验|登机牌/.test(q)&&/哪|几号馆/.test(q))return fixed('H04','模拟值机在当时主展区 4 号馆的中国民航主展台。 [H04]')
    }
    if(!current&&!bus&&!/怎么去|打车|出租|交通|怎么走|带娃|孩子|优惠资格|高栏|莲洲|儿童|学生|老人|小孩|开售|套票|退票|怎么|哪里|哪里买|境外|护照|证件|预约/.test(q)&&/主展区|航展门票|普通票/.test(q)&&/多少钱|多少元|票价|价格/.test(q))return fixed('H18','第十六届主展区普通个人票 600 元，优惠票 400 元，优惠资格依票种条款核验。展期已结束。 [H18]')
    if(!current&&/跨市|跨城|广州|深圳/.test(q)&&/回程|返程|回家|怎么回/.test(q)&&!/带孩子|值机|晚上|票价|余票|几时|几点|哪个站/.test(q))return fixed('H03','第十六届跨市专线返程须从航展中心 4 号门乘摆渡车到白龙路中转枢纽，再凭手环换乘对应城市专线。展期已结束。 [H03]')
    if(!current&&/珠海站/.test(q)&&/主展区|航展中心/.test(q)&&!/分钟|赶|寄存|时间|能否|改签|余票/.test(q))return fixed('H14','当届路线为珠海站换乘珠机城际至珠海机场站，由 1 号口步行约 500 米到航展中心 1 号门。展后请查当日车次。 [H14]')
    return null
  }
  return {understand,admission,resolve,needsReview}
})()
