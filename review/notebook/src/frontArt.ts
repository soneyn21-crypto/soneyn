import {sheetImage} from "./sheetImage"
declare const FRONT_ART:string[]
export const frontArt=FRONT_ART.map(src=>sheetImage(src))
