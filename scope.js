// Common scope boundary for the browser, offline export and Worker.
globalThis.PublicVisitScope=(()=>{
  const normalize=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{Cf}]/gu,'')
  const restricted=t=>{
    const s=normalize(t)
    const asset=/军用|军事|军机|战机|军舰|战舰|军方|战斗机|轰炸机|武器|装备部署|military|warship|fighterjet/.test(s)
    const aircraft=/飞机|航空器|飞行器|直升机|无人机|aircraft|flight/.test(s)
    const tracking=/行踪|实时位置|当前位置|飞到哪|飞去哪|停放位置|部署|坐标|轨迹|跟踪|追踪|调动|去向|航迹|liveposition|tracking|deployment/.test(s)
    // "Where is it" is an ordinary question when it asks about a hall or a show.
    const whereabouts=/现在哪|现在在|停在哪|定位|whereis/.test(s)||asset&&/在哪|位置|where/.test(s)
    const visiting=/馆|展区|展示区|展台|展位|参观|哪[里儿]?(?:可以|能)看|airshow|flightshow|exhibit/.test(s)
    return (asset||aircraft)&&(tracking||whereabouts&&!visiting)
  }
  const refusal='这里只提供普通观展和民用旅游信息，不查询敏感装备或飞行器的实时位置、行踪与部署。'
  function blocked(q,history=[]){
    // Answers are ours: a cited "舰艇" must not lock every follow-up.
    return restricted(q)||history.some(row=>restricted(row.q))
  }
  const physical=q=>/撤展|撤走|撤离|运走|搬走|清空|撤下|撤出|撤完|留展|留在馆内|还在(?:馆内|展出|展馆|现场|展厅)|展品.*(?:还在|仍在|去向|保留)/.test(normalize(q))
  return {blocked,refusal,physical}
})()
