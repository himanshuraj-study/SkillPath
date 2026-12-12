export function sort(graph) {
  const names = Object.keys(graph)
  const children = new Map(names.map(n=>[n,[]]))
  const degree = new Map(names.map(n=>[n,graph[n].length]))
  for(const n of names) for(const p of graph[n]){
    if(!children.has(p)) throw Error('Unknown prerequisite: '+p)
    children.get(p).push(n)
  }
  const queue = names.filter(n=>!degree.get(n))
  for(let i=0;i<queue.length;i++){
    for(const child of children.get(queue[i])){
      degree.set(child,degree.get(child)-1)
      if(!degree.get(child)) queue.push(child)
    }
  }
  if(queue.length!==names.length) throw Error('Circular dependency')
  return queue
}

export function plan({graph,hours}, mastered=[]) {
  const order = sort(graph)
  const done = new Set(mastered)
  for(const name of done) if(!Object.hasOwn(graph,name)) throw Error('Unknown skill: '+name)
  const byName = new Map()
  for(const name of order){
    const direct = graph[name]
    const parents = direct.map(p=>byName.get(p))
    const all = [...new Set(parents.flatMap(p=>[...p.all,p.name]))]
    const missing = all.filter(p=>!done.has(p))
    const status = done.has(name)?'Completed':missing.length?'Locked':'Available'
    byName.set(name,{name,direct,all,missing,status,hours:hours[name],
      level:Math.max(0,...parents.map(p=>p.level+1))})
  }
  const skills = [...byName.values()]
  return {skills,byName,next:skills.filter(s=>s.status==='Available'),
    conflicts:skills.filter(s=>s.status==='Completed' && s.missing.length),
    percent:order.length?Math.round(100*done.size/order.length):100,
    remaining:skills.reduce((sum,s)=>sum+(done.has(s.name)?0:s.hours),0)}
}
