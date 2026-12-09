const s=require('/Users/nadatlohi/dev/Shaklek/website/node_modules/sharp');s.concurrency(1);const fs=require('fs');
const W=1080,H=1620,TOP=300,SX=540,SY=715,G=3,HEADY=210;
let seed=5;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
// Colours mix across the two sides (founder 2026-12-06). All photos are aligned onto ivory's body
// (xaligned/). POSE GROUPS: sides may only mix inside one group, so no hand is ever cut at the
// middle line ("we see 3 hands"). G1 poses keep both hands off the centre line.
const GROUPS=[[['ivory','LL'],['ivory','SL'],['burgundy','SN'],['burgundy','LN'],['burgundy','LL'],['burgundy','SL']],
 [['ivory','SN'],['ivory','LN']],[['navyZ','SN'],['navyZ','LN'],['navyZ','LL'],['navyZ','SL']]]; // navy from the BACK (founder 2026-12-06: joined hands in front showed 3 hands)
const gid=(c,k)=>GROUPS.findIndex(g=>g.some(x=>x[0]===c&&x[1]===k));
// founder 2026-12-06: ivory lands short/normal, one more short shuffle, then long/longer; then navy (back), burgundy
const ROUNDS=[[['ivory','SN'],0,[10,11,13,15]],[['navyZ','LN'],1,[10,11,13,15]],[['burgundy','SN'],2, /* founder 2026-12-09: end on the short length */[10,11,13,15]]];
const STEPS=[10,11,13,15],HOLD=36,XF=5;
(async()=>{const img={};for(const g of GROUPS)for(const [c,k] of g)img[c+k]=await s((c==='burgundy'?'aligned/':'xaligned/')+c+'-'+k+'.jpg') /* burgundy: own alignment; the cross-colour 0.92 shrink smeared top and bottom */.removeAlpha().raw().toBuffer();
 const headAt=await require('./roll.cjs')([[0,1,1],[60,1,2],[85,1,4],[240,1,3],[262,0,5],[293,0,6]] /* 2026-12-09: SLEEVE > LENGTH > COLOUR > FIT > CHOOSE YOUR WAY > CHECK, each once; CHECK stays on 272 (music) */);const lab={};for(const k of ['SN','LN','LL','SL'])lab[k]=fs.readFileSync('labels/'+k+'.png');
 fs.rmSync('frames6',{recursive:true,force:true});fs.mkdirSync('frames6');let n=0,prevOut=null,blend=0,prevSig='';
 const Q=[[0,HEADY,SX,SY],[SX,HEADY,W,SY],[0,SY,SX,H],[SX,SY,W,H]];
 const frame=async(Ls,Rs,lines,label,start)=>{const out=Buffer.alloc(W*H*3);const A=img[Ls.join('')],B=img[Rs.join('')];
  A.copy(out,0,0,HEADY*W*3); // one face: the head band always comes from the left photo
  const src=[A,B,A,B];for(let i=0;i<4;i++){const [x0,y0,x1,y1]=Q[i];for(let y=y0;y<y1;y++){const o=(y*W+x0)*3;src[i].copy(out,o,o,(y*W+x1)*3);}}
  if(lines){for(let y=HEADY;y<H;y++)for(let x=SX-G;x<SX+G;x++){const o=(y*W+x)*3;out[o]=243;out[o+1]=240;out[o+2]=236;}
  } // two halves only (founder 2026-12-06): no horizontal line
  const sig=gid(...Ls)+'|'+gid(...Rs)+'|'+Ls[0];if(start&&prevOut)blend=(sig===prevSig)?XF:0;prevSig=sig;
  const cur=Buffer.from(out);if(blend>0&&prevOut){const t0=(XF-blend+1)/(XF+1),t=t0*t0*(3-2*t0);for(let j=0;j<out.length;j++)out[j]=prevOut[j]+(cur[j]-prevOut[j])*t;blend--;if(!blend)prevOut=cur;}else prevOut=cur;
  // 2026-12-09 (founder: 'like the pants'): photo at 80% on the right, site-style options panel on the left,
  // lit only when the whole top lands (label set), neutral during the shuffle; small master logo bottom centre.
  const small=await s(out,{raw:{width:W,height:H,channels:3}}).resize(864,1296).raw().toBuffer();
  const col=Ls[0].replace('Z','');// founder 2026-12-09: a few FIT selections, video only: chest at frame 190, + upper arm at 208, kept to the end.
  // Founder 2026-12-09: at each landing the panel selects step by step, one soft click each, on the music's
  // half-beats (~10.6 frames): SLEEVE on the landing, LENGTH +11, then FIT (+21, burgundy +21 and +32).
  const LAND={ivory:49,navy:134,burgundy:219},KEY={ivory:'SN',navy:'LN',burgundy:'SN'},FITS={ivory:['h'],navy:['a'],burgundy:['c','ca']};
  let panel='labels/panel/'+col+'-none.png';
  if(label){const t=n-LAND[col],K=KEY[col];const f=t>=32&&FITS[col][1]?FITS[col][1]:t>=21?FITS[col][0]:'0';
   panel='labels/panel/st-'+col+'-'+K[0]+(t>=11?K[1]:'x')+'-'+f+'.png';}
  const comps=[{input:small,raw:{width:864,height:1296,channels:3},left:W-864,top:TOP},{input:panel,left:22,top:660},{input:'labels/logo-small.png',left:Math.round((1080-163)/2),top:1822},{input:headAt(n),raw:{width:1080,height:60,channels:4},left:0,top:205}]; /* option labels removed (founder 2026-12-06) */
  await s({create:{width:1080,height:1920,channels:3,background:{r:243,g:240,b:236}}}).composite(comps).jpeg({quality:93}).toFile('frames6/f'+String(n++).padStart(4,'0')+'.jpg');};
 let L=['ivory','SN'],R=['ivory','SN'];
 for(const [target,hi,STEPS] of ROUNDS){
  // ONE COLOUR PER ROUND (founder 2026-12-06): both halves share the round's colour while the
  // shapes shuffle; the landing is the complete garment in that colour.
  const gs=GROUPS.map(g=>g.filter(x=>x[0]===target[0])).filter(g=>g.length>1);
  for(const st of STEPS){let a,b;do{const g=gs[Math.floor(rnd()*gs.length)];a=g[Math.floor(rnd()*g.length)];b=g[Math.floor(rnd()*g.length)];}
    while(a.join()===b.join()||a.join()===L.join()||b.join()===R.join()); /* BOTH sides change every step (founder 2026-12-06) */L=a;R=b;for(let f=0;f<st;f++)await frame(L,R,true,null,f===0);}
  L=target;R=target;for(let f=0;f<HOLD;f++)await frame(L,R,false,target[1],f===0);}
 for(let f=0;f<95;f++)await frame(L,R,false,L[1],false); // AND MORE.
 console.log('frames',n);})();
