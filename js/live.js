import {pic,ready,dims} from './d.js';
// Draws one tile of a shared video into a canvas (i is a number in the 5x3 style video, or [x,y,w,h] as fractions), and reports its average colour.
const one=document.createElement('canvas');one.width=one.height=1;const o=one.getContext('2d',{willReadFrequently:true}),mid=document.createElement('canvas');mid.width=mid.height=16;const m=mid.getContext('2d');
export function tile(cv,v,i,{fit=false}={}){if(!ready(v))return null;const[VW,VH]=dims(v),[a0,b0,c0,d0]=i.length?i:[i%5/5,(i/5|0)/3,1/5,1/3],x=cv.getContext('2d');let sw=c0*VW-4,sh=d0*VH-4,sx=a0*VW+2,sy=b0*VH+2;if(fit){const a=cv.width/cv.height;if(sw/sh>a){const n=sh*a;sx+=(sw-n)/2;sw=n}else{const n=sw/a;sy+=(sh-n)/2;sh=n}}x.drawImage(pic(v),sx,sy,sw,sh,0,0,cv.width,cv.height);
 m.imageSmoothingQuality='high';m.drawImage(cv,0,0,16,16);o.drawImage(mid,0,0,1,1);return o.getImageData(0,0,1,1).data}
