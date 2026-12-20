// Q: the site's version stamp (window.V, written into each page by build.py), added to every file a script fetches so a phone never pairs a new page with an old cached picture.
export const Q=self.V?'?v='+self.V:'',phone=innerWidth<=700,$=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const NAMES=['Classic','Console Scope','Acid Scope','Smoke Warp','Light Synth','Hyperlight','Media Deck','Effect Stack','Diamond Box','Orbitals','Twin Cubes','Wire Tunnel','Deep End','Ink Press','Polygon Coast'];
// A shared video of all fifteen styles. When the phone won't play it (iPhones in Low Power Mode hold every video back until a tap, and
// reduced motion asks us not to), the screens show one still frame of the same video instead (img/<name>-still.webp), and the first tap
// anywhere starts the pictures. Draw from pic(v), check ready(v), measure with dims(v): they answer for whichever is showing.
export function video(src='img/wall-tiny.mp4'+Q){const v=document.createElement('video');v.id='v';v.className='vid';v.muted=v.loop=v.playsInline=true;v.src=src;v.setAttribute('aria-hidden','true');document.body.append(v);v.still=null;
 const hold=()=>{if(v.still||!v.paused&&v.readyState>=2)return;const i=new Image();i.src=src.replace('.mp4','-still.webp');v.still=i;v.dispatchEvent(new Event('held'))};
 v.addEventListener('playing',()=>{v.still=null});
 if(still)hold();else{v.play().catch(hold);setTimeout(()=>{if(v.paused)hold()},2500);const go=()=>{if(v.still)v.play().catch(()=>{})};addEventListener('touchend',go,{passive:true});addEventListener('click',go)}
 return v}
export const pic=v=>v.still||v,ready=v=>v.still?v.still.complete&&v.still.naturalWidth>0:v.readyState>=2,dims=v=>v.still?[v.still.naturalWidth,v.still.naturalHeight]:[v.videoWidth,v.videoHeight];
// source rectangle in pixels of style i inside the 5x3 video (or of a fraction rectangle)
export const cell=(v,i)=>{const[W,H]=dims(v);if(i.length){const[a,b,c,d]=i;return[a*W+2,b*H+2,c*W-4,d*H-4]}const w=W/5,h=H/3;return[i%5*w+2,(i/5|0)*h+2,w-4,h-4]};   // or [x,y,w,h] as fractions of the frame, for videos laid out otherwise
export function run(f,ms=33){let l=0,a=0;const go=t=>{if(t-l>=ms-4){l=t;const s=performance.now();f(t/1000);a+=(performance.now()-s-a)*.1;if(a>13&&ms<60)ms*=2}requestAnimationFrame(go)};requestAnimationFrame(go);window.LIVE=()=>f(performance.now()/1000)}
export function fit(c,r=Math.min(devicePixelRatio,2)){const w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h;return true}}
export const COMMA='M50 0C80 0 100 25 100 58C100 113 66 155 13 175L5 162C36 145 55 125 58 98C53 99.5 49 100 45 100C19 100 0 79 0 51C0 22 21 0 50 0Z';
