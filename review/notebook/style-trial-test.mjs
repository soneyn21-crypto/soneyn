// Node 26, isolated clock and storage. No gameplay or payment access.
import assert from "node:assert/strict"
import {styleTrial} from "./src/styleTrial.ts"
const store=new Map()
Object.defineProperty(globalThis,"localStorage",{value:{
 getItem:key=>store.get(key)??null,
 setItem:(key,value)=>store.set(key,value)
}})
const trial=styleTrial("notebook.demo.v1")
const full=styleTrial("notebook.duel.v1")
const midnight=Date.parse("2026-12-21T00:00:00+09:00")
const end=midnight+86_400_000
// The first opening starts the day at once.
assert.equal(trial.status(midnight).active,false)
assert.equal(trial.visit(midnight),true)
assert.equal(trial.status(midnight).remaining,86_400_000)
assert.equal(trial.status(midnight).label,"명화 무료 · 24시간 남음")
assert.equal(styleTrial("notebook.demo.v1").visit(midnight+1),false)
assert.equal(trial.status(midnight-1).active,false)
assert.equal(trial.status(end-1).active,true)
assert.equal(trial.status(end-1).label,"명화 무료 · 1분 남음")
assert.equal(trial.takeNotice(end-1),false)
assert.equal(trial.status(end).active,false)
assert.equal(trial.takeNotice(end),true)
assert.equal(trial.takeNotice(end+1),false)
assert.equal(trial.status(end-1).active,false)
assert.equal(trial.visit(end+86_400_000),false)
assert.equal(full.status(midnight).used,false)
// Someone who opened the book under the old rule still gets the full day.
store.set(full.key,JSON.stringify({firstDay:1,until:0,notified:false}))
assert.equal(full.visit(midnight+5*86_400_000),true)
assert.equal(full.visit(midnight+9*86_400_000),false)
assert.equal(store.size,2)
globalThis.localStorage.setItem=()=>{throw Error("Storage denied")}
assert.equal(styleTrial("unavailable").visit(midnight),false)
assert.equal(styleTrial("unavailable").status(midnight).active,false)
console.log("Passed first-visit start, old-rule books, exact 24h expiry, repeated visits, notice, rollback, isolated profiles, unavailable storage.")
