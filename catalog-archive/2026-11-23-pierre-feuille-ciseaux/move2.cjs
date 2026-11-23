const s=require('/Users/nadatlohi/dev/Shaklek/website/node_modules/sharp');
const [,,inp,out,EXs,DD,EYs]=process.argv; const EX=+EXs,dd=+DD,EY=+EYs;
(async()=>{
const {data,info}=await s(inp).removeAlpha().raw().toBuffer({resolveWithObject:true});
const W=info.width,H=info.height,N=W*H;
const fg=new Uint8Array(N);
for(let i=0;i<N;i++){const r=data[3*i],g=data[3*i+1],b=data[3*i+2];const l=(r+g+b)/3;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);fg[i]=(l<205||mx-mn>32)?1:0;}
// dilate 7
function dil(m,rad){let o=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!m[y*W+x])continue;for(let dy=-rad;dy<=rad;dy++){const yy=y+dy;if(yy<0||yy>=H)continue;for(let dx=-rad;dx<=rad;dx++){const xx=x+dx;if(xx<0||xx>=W)continue;o[yy*W+xx]=1}}}return o}
const m=dil(fg,7);
// components
const lab=new Int32Array(N);let c=0;const sizes=[],touchL=[];
for(let i=0;i<N;i++){if(!m[i]||lab[i])continue;c++;let st=[i];lab[i]=c;let n=0,tl=false;while(st.length){const p=st.pop();n++;const x=p%W,y=(p/W)|0;if(x===0)tl=true;for(const q of [p-1,p+1,p-W,p+W]){if(q<0||q>=N)continue;if((q===p-1&&x===0)||(q===p+1&&x===W-1))continue;if(m[q]&&!lab[q]){lab[q]=c;st.push(q)}}}sizes[c]=n;touchL[c]=tl}
const L=new Uint8Array(N),R=new Uint8Array(N);
for(let i=0;i<N;i++){if(!lab[i])continue;const x=i%W;if(touchL[lab[i]]&&sizes[lab[i]]>2000)L[i]=1;else if(sizes[lab[i]]>2000)R[i]=1;}
console.log('comps',c,'L',L.reduce((a,b)=>a+b),'R',R.reduce((a,b)=>a+b));
// background plate: grid average of non-mask pixels
const G=16,gw=Math.ceil(W/G),gh=Math.ceil(H/G);const acc=new Float64Array(gw*gh*4);
for(let i=0;i<N;i++){if(m[i])continue;const x=i%W,y=(i/W)|0;const k=((y/G|0)*gw+(x/G|0))*4;acc[k]+=data[3*i];acc[k+1]+=data[3*i+1];acc[k+2]+=data[3*i+2];acc[k+3]++;}
const grid=new Float64Array(gw*gh*3);const have=new Uint8Array(gw*gh);
for(let k=0;k<gw*gh;k++)if(acc[4*k+3]>20){for(let j=0;j<3;j++)grid[3*k+j]=acc[4*k+j]/acc[4*k+3];have[k]=1}
// fill missing by iterative neighbour averaging
for(let it=0;it<200;it++){let miss=0;const nh=have.slice();for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const k=gy*gw+gx;if(have[k])continue;let s3=[0,0,0],n=0;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=gx+a,Y=gy+b;if(X<0||Y<0||X>=gw||Y>=gh)continue;const q=Y*gw+X;if(have[q]){for(let j=0;j<3;j++)s3[j]+=grid[3*q+j];n++}}if(n){for(let j=0;j<3;j++)grid[3*k+j]=s3[j]/n;nh[k]=1}else miss++}have.set(nh);if(!miss)break}
const gbuf=Buffer.alloc(gw*gh*3);for(let k=0;k<gw*gh*3;k++)gbuf[k]=Math.round(grid[k]);
const plate=await s(gbuf,{raw:{width:gw,height:gh,channels:3}}).blur(1.5).resize(W+EX,H+EY,{kernel:'cubic',fit:'fill'}).raw().toBuffer();
// grain: measure bg residual std
let v=0,n=0;for(let i=W;i<N-W;i+=7){if(m[i]||m[i+1]||m[i-1])continue;const d=data[3*i+1]-(data[3*i-2]+data[3*i+4])/2;v+=d*d;n++}const sd=Math.sqrt(v/n/1.5);console.log('grain sd',sd.toFixed(2));
const W2=W+EX,H2=H+EY,N2=W2*H2;const outb=Buffer.alloc(N2*3);
function rnd(){let u=0;for(let k=0;k<4;k++)u+=Math.random();return (u-2)*1.73}
for(let i=0;i<N2;i++){const g=rnd()*sd;for(let j=0;j<3;j++)outb[3*i+j]=Math.max(0,Math.min(255,plate[3*i+j]+g));}
// feathered alpha for each component
async function feather(M){const b=Buffer.alloc(N);for(let i=0;i<N;i++)b[i]=M[i]?255:0;return s(b,{raw:{width:W,height:H,channels:1}}).blur(2.5).extractChannel(0).raw().toBuffer()}
const aL=await feather(L),aR=await feather(R);
function paste(A,dx,dy){for(let y=0;y<H2;y++){const sy=y-dy;if(sy<0||sy>=H)continue;for(let x=0;x<W2;x++){const sx=x-dx;if(sx<0||sx>=W)continue;const si=sy*W+sx;const a=A[si]/255;if(!a)continue;const di=y*W2+x;for(let j=0;j<3;j++)outb[3*di+j]=Math.round(outb[3*di+j]*(1-a)+data[3*si+j]*a)}}}
paste(aR,EX,EY);paste(aL,0,EY+dd);
// right edge: arm shifted right leaves source-left edge fine; left arm shifted down: extend sleeve to edge is already at x=0
await s(outb,{raw:{width:W2,height:H2,channels:3}}).png().toFile(out);
})();
