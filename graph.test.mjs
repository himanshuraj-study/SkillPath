import test from 'node:test'
import assert from 'node:assert/strict'
import {sort} from './graph.mjs'

test('advanced topics must follow prerequisites',()=>{
  assert.deepEqual(sort({React:['JavaScript'],JavaScript:[]}),['JavaScript','React'])
})

import {plan} from './graph.mjs'
import {paths} from './curriculum.mjs'
const sample={graph:{D:['B','C'],B:['A'],C:['A'],A:[]},hours:{A:1,B:2,C:3,D:4}}

test('branching paths join only after both parents',()=>{
  const r=plan(sample,['A'])
  assert.deepEqual(r.skills.map(s=>s.name),['A','B','C','D'])
  assert.deepEqual(r.next.map(s=>s.name),['B','C'])
  assert.deepEqual(r.byName.get('D').all,['A','B','C'])
  assert.equal(plan(sample,['A','B']).byName.get('D').status,'Locked')
})
test('cycle in a disconnected branch',()=>{
  assert.throws(()=>sort({A:[],B:['C'],C:['B']}),/Circular/)
})
test('unknown prerequisite',()=>{
  assert.throws(()=>sort({A:['toString']}),/Unknown prerequisite/)
})
test('unknown declared skill',()=>{
  assert.throws(()=>plan(sample,['X']),/Unknown skill/)
})
test('mastered prerequisites excluded from recommendations and hours',()=>{
  const r=plan(sample,['A','B','C'])
  assert.equal(r.percent,75)
  assert.equal(r.remaining,4)
  assert.deepEqual(r.next.map(s=>s.name),['D'])
})
test('completed roadmap',()=>{
  const r=plan(sample,['A','B','C','D'])
  assert.equal(r.remaining,0)
  assert.equal(r.percent,100)
  assert.deepEqual(r.next,[])
  assert.deepEqual(r.conflicts,[])
})
test('inconsistent declarations cannot bypass indirect prerequisites',()=>{
  const r=plan(sample,['B','C'])
  assert.equal(r.conflicts.length,2)
  assert.deepEqual(r.byName.get('D').missing,['A'])
  assert.equal(r.byName.get('D').status,'Locked')
})
for(const path of paths) test(path.title+' can be finished in order',()=>{
  const done=[]
  for(const s of plan(path).skills){
    assert.ok(s.hours>0)
    assert.ok(s.direct.every(p=>done.includes(p)))
    assert.equal(plan(path,done).next[0].name,s.name)
    done.push(s.name)
  }
  assert.equal(plan(path,done).percent,100)
})
