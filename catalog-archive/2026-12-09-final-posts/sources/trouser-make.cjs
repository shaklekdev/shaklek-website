// Cuffed Trousers options reel, same format as the Peplum options reel (04-peplum-video/POST-approved/make5.cjs).
// Founder 2026-12-07: "be careful with the pose: never 3 hands or 3 legs".
// - Every photo is aligned so the middle of the legs sits on the cut line x=540 (align.cjs).
// - Halves MIX only inside a pose group: White (hand at the collar, all 4 versions) and Ivory
//   (hand on the hip, SF/SC/WF; ivory WC is framed differently, so it never mixes).
// - Navy and Burgundy have both hands joined in front ON the centre line: never split, shown whole.
// - A light 6px line marks the cut while the halves shuffle (as on the Peplum reel).
const s=require('/Users/nadatlohi/dev/Shaklek/website/node_modules/sharp');s.concurrency(1);const fs=require('fs');
const W=1080,H=1620,TOP=300,SX=540,G=3,HEADY=210;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const GROUPS={white:['SF','SC','WF','WC'],ivory:['SF','SC','WF']};
const STEPS=[10,11,13,15],HOLD=36,XF=5,WHOLE=32;
(async()=>{const img={},GAP={};const gaps=require('./gaps.cjs');// Founder 2026-12-07: the face was cut mid-face by the title band (nose on navy/burgundy, a strip of dark
 // hair on ivory). Crop just under the chin on every photo: shift up, extend the floor at the bottom.
 const UP={navy:45,burgundy:45,ivory:95};
 const load=async(c,k,dir)=>{const b=await s(dir+'/'+c+'-'+k+'.jpg').resize(W,H,{fit:'cover',position:'top'}).toBuffer();const u=UP[c]||0;
  img[c+k]=await s(b).extract({left:0,top:u,width:W,height:H-u}).extend({bottom:u,extendWith:'copy'}).removeAlpha().raw().toBuffer();};
 // ORIGINAL photos (src/): they are already centred on the inner seam (checked 2026-12-07 with
 // markers); the automatic 'leg gap' alignment had locked onto the arm gap and shifted them wrong.
 for(const [c,ks] of Object.entries(GROUPS))for(const k of ks)await load(c,k,'src');await load('navy','SF','src');await load('burgundy','WC','src');
 const headAt=await require('./roll.cjs')([[0,1,1],[72,1,2],[108,1,4],[180,1,3],[215,1,7],[250,0,5],[285,0,6]] /* founder 2026-12-07: FIT and DETAILS in the loop too */);
 fs.rmSync('frames',{recursive:true,force:true});fs.mkdirSync('frames');let n=0,prevOut=null,blend=0,prevSig='';
 const frame=async(Lk,Rk,lines,start,fadeAlways)=>{const out=Buffer.alloc(W*H*3);const A=img[Lk],B=img[Rk];
  // Founder 2026-12-07: the cut must never run through the trousers. Above the crotch the WHOLE
  // frame is photo A (waist, hips, top: one garment, nothing cut); below it the right half is
  // photo B, cut on the inner seam between the legs; a 40-row blend joins them. No visible line.
  const C0=720,C1=760;if(Lk===Rk)A.copy(out,0,0,W*H*3);else{A.copy(out,0,0,C0*W*3);
  for(let y=C0;y<H;y++){const o=y*W*3;if(y<C1)A.copy(out,o,o,o+SX*3);
   if(y>=C1){const ga=GAP[Lk][y],gb=GAP[Rk][y];
     if(!ga||!gb){B.copy(out,o+SX*3,o+SX*3,o+W*3);continue;}
     // Seam follows the real gap between the legs (no sliver of B's left leg next to A's left leg).
     const x0=ga[0],x1=gb[1];A.copy(out,o,o,o+x0*3);B.copy(out,o+x1*3,o+x1*3,o+W*3);
     if(x0<x1){for(let x=x0;x<x1;x++){const j=o+x*3;const src=(x<ga[1])?A:(x>=gb[0]?B:A);out[j]=src[j];out[j+1]=src[j+1];out[j+2]=src[j+2];}}
     else{const m=(x0+x1)>>1;A.copy(out,o,o,o+m*3);B.copy(out,o+m*3,o+m*3,o+W*3);}
     continue;}else{const t=(y-C0)/(C1-C0);for(let j=o+SX*3;j<o+W*3;j++)out[j]=A[j]+(B[j]-A[j])*t;}}
  }
  const sig=(Lk.replace(/[A-Z]+$/,''))+'|'+(Rk.replace(/[A-Z]+$/,''));// NO crossfade while the halves shuffle: a fade between two leg shapes shows a ghost third leg
  // for a few frames (seen on frame 120 of the first render). Fades only between whole photos.
  // NO crossfades at all (2026-12-07 check on the exported mp4): a fade between two photos shows two
  // bodies at once for a few frames, the same ghost limb problem. Clean cuts only.
  blend=0;prevSig=sig;
  const cur=Buffer.from(out);if(blend>0&&prevOut){const t0=(XF-blend+1)/(XF+1),t=t0*t0*(3-2*t0);for(let j=0;j<out.length;j++)out[j]=prevOut[j]+(cur[j]-prevOut[j])*t;blend--;if(!blend)prevOut=cur;}else prevOut=cur;
  await s({create:{width:1080,height:1920,channels:3,background:{r:243,g:240,b:236}}}).composite([{input:out,raw:{width:W,height:H,channels:3},left:0,top:TOP},{input:headAt(n),raw:{width:1080,height:60,channels:4},left:0,top:205},
   // Founder 2026-12-07: master logo (branding/source/shaklek-logo.svg, never typed in a font).
   {input:'labels/logo-small.png',left:Math.round((1080-163)/2),top:1822}, // founder: bottom centre, smaller; below the feet
   // Founder 2026-12-07: make it obvious it is ONE trouser customised: the site's options, lit as they change.
   {input:'labels/panel/'+Lk.replace(/^(navy|burgundy|ivory)/,'$1-')+'.png',left:40,top:TOP+400}]).jpeg({quality:93}).toFile('frames/f'+String(n++).padStart(4,'0')+'.jpg');};
 // Founder 2026-12-07: splitting the trousers in halves always cut through the garment (two
 // attempts, see make-split-rejected.cjs). WHOLE PHOTOS ONLY, quick cuts between the versions.
 // Founder 2026-12-07: SAME POSE throughout so people see the difference. Navy and burgundy share one
 // pose (burgundy = navy recoloured); white and ivory are other poses, so they are out. Burgundy SF is
 // a different photo, so it is out too. All aligned on navy-SC's upper body (align2.cjs).
 // Founder 2026-12-07: add ivory in the SAME pose (generated from navy, re-tinted to the catalogue
 // ivory: ivfix.cjs) and show EACH design ONCE. One change per step: colour OR shape, never both.
 // Founder 2026-12-07: the generated ivory looked 'too genAI, not building trust': catalogue photos only.
 // Order found by search so the changes cycle LEG > LENGTH > COLOUR and each colour is one block.
 // Founder 2026-12-07: each title word ONCE, in order: LEG > LENGTH > COLOUR > FIT > DETAILS.
 const PATH=['navy-WF','navy-SF','navy-SC','burgundy-SC'];
 for(const p of PATH){const [c,k]=p.split('-');await load(c,k,'naligned');}
 for(let a=1;a<PATH.length;a++){const [c0,k0]=PATH[a-1].split('-'),[c1,k1]=PATH[a].split('-');if((c0!==c1)===(k0!==k1))throw new Error('two changes at once: '+PATH[a-1]+' > '+PATH[a]);}
 let L,R;for(const p of PATH){L=R=p.replace('-','');for(let f=0;f<36;f++)await frame(L,R,false,f===0);}
 // Founder 2026-12-07: end on the REAL ivory catalogue photo (its own pose is fine), then one design switch.
 for(const k of ['SC']){await load('ivory',k,'src');L=R='ivory'+k;for(let f=0;f<36;f++)await frame(L,R,false,f===0);}
 for(let f=0;f<140;f++)await frame(L,R,false,false); // AND MORE. / CHECK OUR WEBSITE.
console.log('frames',n);})();
