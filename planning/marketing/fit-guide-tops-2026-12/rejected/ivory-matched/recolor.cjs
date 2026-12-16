const s=require('sharp');
const T=[240,228,207]; // real ivory swatch, public/fabric/linen-ivory.jpg
const SKIN=[0.41,0.33,0.26], NEU=[1/3,1/3,1/3];
const chrom=(r,g,b)=>{const t=r+g+b||1;return[r/t,g/t,b/t]};
const d2=(a,b)=>(a[0]-b[0])**2+(a[2]-b[2])**2;
(async()=>{for(const [f,out,cut=0] of JSON.parse(process.argv[2])){
 const img=s(f); const m=await img.metadata();
 // fabric reference = chest patch (verified on crops to land on fabric)
 const pw=Math.round(m.width*.12),ph=Math.round(m.height*.08),pl=Math.round(m.width*.44),pt=Math.round(m.height*.36);
 const p=await s(f).extract({left:pl,top:pt,width:pw,height:ph}).raw().toBuffer({resolveWithObject:true});
 let F=[0,0,0],n=0;for(let i=0;i<p.data.length;i+=p.info.channels){F[0]+=p.data[i];F[1]+=p.data[i+1];F[2]+=p.data[i+2];n++}F=F.map(v=>v/n);
 const FC=chrom(...F), G=T.map((t,i)=>t/F[i]);
 const {data,info}=await s(f).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const o=Buffer.alloc(data.length), mk=Buffer.alloc(info.width*info.height);
 const sg=2*0.014**2;
 for(let i=0,j=0;i<data.length;i+=3,j++){const r=data[i],g=data[i+1],b=data[i+2];const c=chrom(r,g,b);
  const ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  const dn=Math.hypot(c[0]-NEU[0],c[2]-NEU[2]);
  let w=ss(0.003,0.010,dn)*(1-ss(0.395,0.412,c[0]))*(1-ss(0.278,0.262,c[2])*0)*(c[2]>c[0]?0:1);
  const L=(r+g+b)/3; if(L<70) w*=Math.max(0,(L-30)/40);
  mk[j]=w*255;}
 const bl=await s(mk,{raw:{width:info.width,height:info.height,channels:1}}).blur(5).extractChannel(0).raw().toBuffer();
 for(let j=0;j<bl.length;j++){let w=bl[j]/255; w=Math.max(0,Math.min(1,(w-0.5)/0.35)); const yy=Math.floor(j/info.width)/info.height; if(cut) w*=Math.max(0,Math.min(1,(yy-cut)/0.02)); mk[j]=w*255;
  for(let k=0;k<3;k++){const v=data[j*3+k];o[j*3+k]=Math.min(255,Math.round(v*(1-w)+v*G[k]*w));}}
 await s(o,{raw:{width:info.width,height:info.height,channels:3}}).jpeg({quality:92,mozjpeg:true}).toFile(out);
 await s(mk,{raw:{width:info.width,height:info.height,channels:1}}).jpeg().toFile(out.replace('.jpg','-mask.jpg'));
 console.log(f.split('/').pop(),'fabric',F.map(v=>v|0).join(','),'gain',G.map(v=>v.toFixed(2)).join(','));
}})();
