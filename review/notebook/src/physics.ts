import {LIFE} from "./damage"
import {spinning} from "./spin"
import {rumble,strikePattern,hurtPattern} from "./haptics"
import {spatter,isSlash} from "./warfx"
import {family} from "./engine"
import {schoolOf} from "./affinity"
import {chargeContact} from "./focus"
import {page} from "./pages"
import {impact,strikeLevel,skinContact} from "./cinema"
import {state} from "./state"
import {AudioFX} from "./audio"
import {getStats} from "./shop"
import type {Hit} from "./engine"
function addText(x: number, y: number, text: string, color: string) {
  state.texts.push({ x, y, text, color, life: 0.75 });
}

function spawnSparks(x: number, y: number, color: string, count: number) {
  // A few flecks say it; a cloud of them only hides the cut.
  count=Math.min(Math.ceil(count*.4),24-state.sparks.length)
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 90 + Math.random() * 240;
    state.sparks.push({
      x, y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      color,
      life: 0.25 + Math.random() * 0.2
    });
  }
}


export function fade(dt:number){
  state.sparks.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; });
  state.sparks = state.sparks.filter(s => s.life > 0);
  state.texts.forEach(t => { t.y -= 32 * dt; t.life -= dt; });
  state.texts = state.texts.filter(t => t.life > 0);

  state.shake = Math.max(0, state.shake - dt * 28);
  state.flash = Math.max(0, state.flash - dt * 1.8);

}

function contactPulse(h:Hit,guarded:boolean,finish:boolean){
 const dealt=h.by===0?h.damage:h.other,p=state.player
 if(h.kind==="clash")return rumble([30,16,30],.5)
 if(h.by!==0)return dealt>0?rumble(guarded?12:hurtPattern,guarded?.2:.8):undefined
 if(h.follow)return rumble(16,.05)
 if(guarded)return rumble([18,14,18],.3)
 // Damage grows with the story, so the feel follows the player's own pull and charge instead.
 const school=schoolOf.get(getStats().weapon.id)
 rumble(...strikePattern(p&&spinning(p)?1:p?.power??0,p&&spinning(p)?.7:p?.charge??0,school==="blunt"?1.25:school==="pole"?.86:1,finish))
}
export function effects(h:Hit,guarded=false,defeated=false){
  contactPulse(h,guarded,defeated)
  skinContact(h,defeated)
  const id=state.mode==="battle"?"han":h.kind==="clash"||h.by===0?getStats().weapon.id:state.enemy?.officer?.weapon??page(state.stage).weapon.id
  if(h.follow){
    if(state.hitstop<=0)AudioFX.combo((state.player?.shot??0)%6||2,defeated,0)
    state.shake=Math.max(2.6,state.shake)
    spawnSparks(h.x,h.y,"#bb2334",6)
    spatter(h.x,h.y,h.angle,false,defeated,0,true)
    state.texts.push({x:h.x,y:h.y-22,text:(h.damage*100).toLocaleString("ko-KR"),life:.62,color:"#194897",pop:1,a:h.angle+(state.texts.length%3-1)*.5,weight:.1})
    return
  }
  const force=strikeLevel(h,guarded,defeated)
  impact(h,id,force)
  if(force){
    AudioFX.strikeAccent(force,schoolOf.get(id),guarded||h.kind==="clash")
    if(state.mode!=="battle")state.hitstop=Math.max(state.hitstop,.012+.108*force**2)
  }
  if(h.detail&&h.detail!=="간파"&&!state.crowd)state.texts.push({x:Math.max(34,Math.min(346,h.x)),y:h.y-12,text:h.detail,life:.35,color:h.by?"#bb2334":"#194897"})

  const {x,y,angle,damage,other,kind}=h
  const clash=kind==="clash",back=kind==="back"
  const color=back?"#bb2334":clash?"#194897":"#194897"
  state.shake=Math.max(state.shake,clash?9:guarded?3:h.by===0?4+Math.min(5,damage/14)+2*(state.player?.charge??0):5)
  state.flash=clash?0.36:0
  if(state.crowd&&!clash&&h.by===0){if(back&&state.hitstop===0)AudioFX.playBackstab()}
  else if(back)AudioFX.playBackstab()
  else {
    AudioFX.playClash(id,clash)
  }
  if(!state.crowd&&state.mode!=="battle"&&damage>0)AudioFX.react(((h.by===0?state.enemy:state.player)?.hp??1)<=0,x)
  if(!clash&&!guarded&&damage>0&&(isSlash(id)||family(id)==="창")){
    const attacker=h.by===0?state.player:state.enemy
    const victim=h.by===0?state.enemy:state.player
    const direct=!!state.crowd&&h.by===0
    spatter(direct?x:victim?.x??x,direct?y:victim?.y??y,angle,back,direct?defeated:(victim?.hp??1)<=0,
      attacker&&attacker.dashTime>0?attacker.charge??0:0,family(id)==="창")
  }
  chargeContact(h)
  spawnSparks(x,y,color,clash?22:14)
  const popup=(n:number,offset:number,critical:boolean,col:string)=>{
    // A sweep through a crowd adds up to one growing number instead of papering over the field.
    const fresh=state.crowd?state.texts.filter(e=>e.pop&&e.sum!==undefined&&e.life>.56):[]
    if(fresh.length>1||fresh.some(e=>e.many)){
      const big=fresh.reduce((a,b)=>b.sum!>a.sum!?b:a);big.sum=fresh.reduce((n,e)=>n+e.sum!,n);big.text=(big.sum!*100).toLocaleString("ko-KR");big.life=.7;big.bump=state.time;big.dead=false;big.many=fresh.reduce((n,e)=>n+(e.many??1),1);big.x=Math.max(104,Math.min(276,big.x));big.pop=Math.max(2,big.pop!)
      state.texts=state.texts.filter(e=>e===big||!e.pop||e.life<=.56&&Math.hypot(e.x-big.x,e.y-big.y)>90);return
    }
    const crowded=state.texts.filter(e=>e.pop&&e.life>.4&&Math.abs(x-e.x)<96&&Math.abs(y-52-e.y)<84).length
    // The number rises from whoever was cut, not from the gap between the two.
    const hurt=clash?undefined:h.by?state.player:state.crowd?undefined:state.enemy
    const px=Math.max(57,Math.min(323,(hurt?.x??x)+offset+(crowded%2?30:0)))
    const py=Math.max(79,Math.min(514,(hurt?.y??y)-47-(crowded%3)*33))
    if(!state.crowd)state.texts=state.texts.filter(t=>!t.pop||Math.hypot(t.x-px,t.y-py)>70)
    state.texts.push({x:px,y:py,text:(n*100).toLocaleString("ko-KR"),life:LIFE,color:col,pop:h.detail==="간파"?3:critical?2:1,sum:n,a:h.angle,weight:Math.min(1,n/Math.max(1,getStats().atk*1.3)),dead:h.by===0&&defeated&&n===damage})
  }
  if(damage>0||!clash)popup(damage,clash?-52:0,back,back||h.detail==="간파"?"#bb2334":h.by===0?"#194897":"#202051")
  if(clash){if(other>0)popup(other,52,false,"#bb2334");addText(x,y-13,"챙!",color)}
}

