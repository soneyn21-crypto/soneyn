// Pictures a coming moment will need, asked for ahead of time and held on to, so a page never opens on an empty frame.
const held=new Map<string,Promise<void>>()
export const fetchArt=(...names:string[])=>Promise.all(names.map(n=>{
 let p=held.get(n);if(!p){const im=new Image();im.src=n;held.set(n,p=im.decode().then(()=>{kept.push(im)},()=>{held.delete(n)}))}return p
})).then(()=>{})
const kept:HTMLImageElement[]=[]
// Waits for them, but never keeps the player waiting longer than this.
export const within=(ms:number,p:Promise<unknown>)=>Promise.race([p.then(()=>{},()=>{}),new Promise<void>(r=>setTimeout(r,ms))])
