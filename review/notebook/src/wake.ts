// Composite the whole wake once so intersecting pen strokes cannot overpower the rider.
const layer=document.createElement("canvas")
layer.width=512;layer.height=384
const pen=layer.getContext("2d")!
pen.setTransform(2,0,0,2,368,192)
const mask=pen.createLinearGradient(-174,0,55,0)
for(const [pos,a] of [[0,0],[.19,.28],[.46,.83],[.59,1],[.71,.54],[.79,.12],[1,0]])
  mask.addColorStop(pos,"rgba(0,0,0,"+a+")")

// Solid ink near the shoulder. Shorten the tail instead of fading its entire footprint.
const speedMask=pen.createLinearGradient(-176,0,6,0)
for(const [x,a] of [[0,0],[.12,.28],[.32,.85],[.53,1],[.92,1],[1,0]])
  speedMask.addColorStop(x,"rgba(0,0,0,"+a+")")
export function wake(target:CanvasRenderingContext2D,alpha:number,draw:(c:CanvasRenderingContext2D)=>void,fast=false){
  pen.clearRect(-184,-96,256,192)
  pen.save();draw(pen);pen.restore()
  pen.save();pen.globalCompositeOperation="destination-in"
  pen.fillStyle=fast?speedMask:mask;pen.fillRect(-184,-96,256,192);pen.restore()
  target.save();target.globalAlpha*=Math.min(1,Math.max(0,alpha))
  target.drawImage(layer,-184,-96,256,192);target.restore()
}
