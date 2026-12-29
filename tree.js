// Progress tree: fixed layout plus the rule for lighting each connector.
globalThis.AgentTree=(()=>{
  const experts=['ticket','transit','visit','travel','web']
  // Centre x, centre y, icon path on a 24px grid.
  const nodes={
    understand:[150,24,'M5 5h14v10H10l-5 4z'],
    router:[150,86,'M12 4v15M12 9l-6 5v5M12 9l6 5v5'],
    ticket:[30,172,'M4 8h16v2.5a1.5 1.5 0 0 0 0 3V16H4v-2.5a1.5 1.5 0 0 0 0-3zM14 8v8'],
    transit:[90,172,'M6 5h12v11H6zM6 11h12M8.5 16v2.5M15.5 16v2.5'],
    visit:[150,172,'M3 13l18-8-6 15-4-6z'],
    travel:[210,172,'M3 18l6-9 4 5 3-4 5 8z'],
    web:[270,172,'M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16M4 12h16M12 4c3.4 4 3.4 12 0 16M12 4c-3.4 4-3.4 12 0 16'],
    merge:[150,276,'M6 5v4l6 5l6-5V5M12 14v5'],
    verify:[150,336,'M10.5 5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 0 0 0-11M15 15l4.5 4.5'],
    audit:[150,396,'M12 4l7 3v5c0 4-3 7-7 8c-4-1-7-4-7-8V7zM9 12l2.2 2.2l4.3-4.4']
  }
  const edges=[['understand','router'],...experts.map(e=>['router',e]),...experts.map(e=>[e,'merge']),['merge','verify'],['verify','audit']]
  const lines=d=>['base','lit','flow'].map(c=>'<path class="'+c+'" pathLength="1" d="'+d+'"/>').join('')
  const edge=(from,to,d)=>'<g class="edge" data-from="'+from+'" data-to="'+to+'">'+lines(d)+'</g>'
  function curve([from,to]){
    const [x,y]=nodes[from],[X,Y]=nodes[to]
    const top=y+(experts.includes(from)?52:19),bottom=Y-19,mid=(top+bottom)/2
    return edge(from,to,'M'+x+' '+top+'C'+x+' '+mid+' '+X+' '+mid+' '+X+' '+bottom)
  }
  const markup=names=>'<svg id="tree" viewBox="0 0 300 436">'+edges.map(curve).join('')+
    '<g id="loop">'+edge('audit','web','M150 415v4q0 8 8 8h126q12 0 12-12V190q0-14-7-16')+'<text x="286" y="421" text-anchor="end">证据不足，补搜</text></g>'+
    Object.entries(nodes).map(([id,[x,y,icon]])=>{
      const below=experts.includes(id)
      return '<g class="agent" data-agent="'+id+'" transform="translate('+x+' '+y+')"><title></title>'+
        '<circle class="halo" r="21"/><circle class="disc" r="17"/><circle class="ring" r="17" pathLength="1"/>'+
        '<path class="icon" transform="translate(-9.6 -9.6) scale(.8)" d="'+icon+'"/>'+
        '<g class="badge ok"><circle cx="13" cy="-12" r="6.5"/><path d="M10 -12l2.2 2.2l3.8-4"/></g>'+
        '<g class="badge bad"><circle cx="13" cy="-12" r="6.5"/><path d="M13 -15v3.6M13 -8.9v.1"/></g>'+
        '<text class="name" '+(below?'y="33" text-anchor="middle"':'x="27" y="5"')+'>'+(below?names[id].slice(0,2):names[id])+'</text>'+
        '<text class="time" '+(below?'y="47" text-anchor="middle"':'x="-27" y="4" text-anchor="end"')+'></text></g>'
    }).join('')+'</svg>'
  // looped: the audit asked for the search, so the web node hangs off the audit, not the router.
  function edgeState(states,from,to,looped){
    const source=states[from],target=states[to]
    const result={running:'active',done:'done',failed:'failed',interrupted:'failed'}[target]||''
    if(from==='audit')return looped?result:''
    if(looped&&from==='router'&&to==='web')return ''
    if(source==='failed'||source==='interrupted')return 'failed'
    if(experts.includes(from))return source==='done'?(target==='running'?'active':'done'):''
    // A skipped merge is passed through, the single expert's text goes straight to the verifier.
    return source==='done'||from==='merge'&&source==='skipped'?result:''
  }
  return {markup,edgeState}
})()
