import type {Ledger} from "./shopPlan"
import {freshLegend} from "./renown"
import type { Fighter, Circle, Effect } from "./types"

export const state = {
  trialBook:{orders:[],spent:0,style:""} as Ledger, pendingRoute:-1,
  legend:freshLegend(), arena:{rating:1000,win:0,loss:0,draw:0,streak:0,best:0}, attendance:0,difficulty:1, routes:[1,1,1,1],
  idleSince:0,lastDay:-1,
  showSkin:false,rough:false,master:false,music:32,diamonds:0,resets:0,ownedParts:new Set<string>(),points:{} as Record<string,number>,kit:{} as Record<string,string>,
  haptic:true,warClear:0,sealIndex:-1,warWave:0,warKills:0,warChain:0,
  tickets:0,
  // One to try: the first fall need not cost anything.
  lives:1,
  seals:{} as Record<string,number>,
  challenges:{} as Record<string,number>,
  misses:{} as Record<string,number>, horse:0, upgrades:{} as Record<string,number>, xp:0, tuning:{} as Record<string,string>,
  sensitivity:145,crowd:0, viewW: 380, viewH: 580, mode: "solo", unlocked: 1,
  stage: 1,
  coins: 0,
  inventory:false,cape:false,wings:false,mount:false,
  activeTab: "weapons",
  seenDevices:new Set<string>(),
  ownedHorses:new Set<string>(),
  ownedWeapons: new Set(["han"]),
  ownedSkins: new Set(["changshan"]),
  ownedTrails:new Set(["plain"]),equippedTrail:"plain",equippedSlash:"pen",desk:{} as Record<string,string>,
  ownedShields:new Set(["bare"]),equippedShield:"bare",
  ownedArmor: new Set(["none"]),
  equippedWeapon: "han",
  equippedSkin: "changshan",
  equippedArmor: "none",
  hitstop: 0,
  shake: 0,
  flash: 0,
  paused: true,
  time: 0,
  // The fight is over or a story line is up: everybody stands still.
  still: false,
  drag: { active: false, startX: 0, startY: 0, curX: 0, curY: 0 },
  holes: [] as Circle[],
  stains: [] as (Circle & {color:string})[],
  sparks: [] as (Effect & {vx:number, vy:number})[],
  texts: [] as (Effect & {text:string,pop?:number,sum?:number,many?:number,skill?:boolean,a?:number,weight?:number,bump?:number,dead?:boolean})[],
  player: null as Fighter | null,
  enemy: null as Fighter | null
};
