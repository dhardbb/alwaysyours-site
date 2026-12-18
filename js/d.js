export const phone=innerWidth<=700,$=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const NAMES=['Classic','Console Scope','Acid Scope','Smoke Warp','Light Synth','Hyperlight','Media Deck','Effect Stack','Diamond Box','Orbitals','Twin Cubes','Wire Tunnel','Deep End','Ink Press','Polygon Coast'];
export function video(src='img/wall-tiny.mp4'){const v=document.createElement('video');v.id='v';v.className='vid';v.muted=v.loop=v.playsInline=true;v.src=src;v.setAttribute('aria-hidden','true');document.body.append(v);if(!still)v.play().catch(()=>{});return v}
// source rectangle in pixels of style i inside the 5x3 video
export const cell=(v,i)=>{const w=v.videoWidth/5,h=v.videoHeight/3;return[i%5*w+2,(i/5|0)*h+2,w-4,h-4]};
export function run(f,ms=33){let l=0,a=0;const go=t=>{if(t-l>=ms-4){l=t;const s=performance.now();f(t/1000);a+=(performance.now()-s-a)*.1;if(a>13&&ms<60)ms*=2}requestAnimationFrame(go)};requestAnimationFrame(go);window.LIVE=()=>f(performance.now()/1000)}
export function fit(c,r=Math.min(devicePixelRatio,2)){const w=Math.round(c.clientWidth*r),h=Math.round(c.clientHeight*r);if(c.width!==w||c.height!==h){c.width=w;c.height=h;return true}}
export const COMMA='M50 0C80 0 100 25 100 58C100 113 66 155 13 175L5 162C36 145 55 125 58 98C53 99.5 49 100 45 100C19 100 0 79 0 51C0 22 21 0 50 0Z';
