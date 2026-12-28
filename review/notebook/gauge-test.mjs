// The bar never jumps up, never shows less than a sliver while alive, and its pale stretch always catches up.
import {build} from 'esbuild'
const out=await build({entryPoints:['src/gauge.ts'],bundle:true,write:false,format:'esm'});const {gauge}=await import('data:text/javascript;base64,'+Buffer.from(out.outputFiles[0].text).toString('base64'))
let bad=0;const no=m=>{bad++;console.log('FAIL',m)},f={}
let g=gauge(f,1,0);if(g.fill!==1||g.ghost!==1||g.flash||g.low)no('full')
g=gauge(f,.5,1);if(g.fill!==.5||g.ghost!==1||!g.flash)no('hit keeps the pale stretch and blinks')
g=gauge(f,.5,1.2);if(g.ghost!==1||g.flash)no('pale stretch waits')
let t=1.3,last=1;for(;t<4;t+=.016){g=gauge(f,.5,t);if(g.ghost>last+1e-9)no('pale stretch grew');last=g.ghost}
if(Math.abs(g.ghost-.5)>1e-6)no('pale stretch never caught up '+g.ghost)
g=gauge(f,.2,5);if(!(gauge(f,.2,5.1).low>=0)||gauge(f,.2,5.05).low===0&&gauge(f,.2,5.2).low===0)no('low health does not throb')
g=gauge(f,.001,6);if(g.fill<.06)no('no sliver');g=gauge(f,0,7);if(g.fill!==0)no('dead shows a sliver')
const h={};gauge(h,.3,0);g=gauge(h,.9,.1);if(g.fill>.5)no('healing jumped');for(t=.1;t<2;t+=.016)g=gauge(h,.9,t);if(Math.abs(g.fill-.9)>1e-6)no('healing never arrived')
if(bad)process.exit(1);console.log('PASS the bar: pale stretch, blink, throb, sliver')
