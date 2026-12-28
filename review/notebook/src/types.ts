export type Point = { x: number, y: number }
export type Circle = Point & { r: number }
export type Effect = Point & { color: string, life: number }
export type Fighter = Circle & {
  officer?:import("./officers").Officer
  unit?:{name:string,weapon:string,shield:string,armor:number,speed:number,delay:number,damage:number}
  beforeX?:number
  beforeY?:number
  dashTime:number
  dashAngle:number
  /** One of the crowd: falls to a single blow and rarely strikes. */
  mob?:boolean
  /** One of the heavy things of the first volume, see brutes.ts. */
  brute?:string
  /** A picked man with a gift of his own. */
  trait?:"질풍"|"철벽"|"폭렬"|"불사"
  veteran?:"둔장"|"군후"|"군사마"|"교위"|"철기병"
  cleaveShot?:number
  shot:number
  rally?:boolean
  lastHitBy:number
  flurry?:{beat:number,left:number,damage:number}
  dragRate:number
  charge?:number
  pulsed?:boolean
  releaseRing?:{x:number,y:number,r:number,tick:number}
  power: number
  isPlayer: boolean
  aimX: number
  aimY: number
  vx: number
  vy: number
  hp: number
  maxHp: number
  facing: number
  exaggerate: number
  swing: number
  squash: number
  clashCd: number
  aiCd: number
  hitFlash: number
  capeNodes: Point[]
}
export type Cosmetic = { id: string, statTier: 0, isPaidSkin: true }
