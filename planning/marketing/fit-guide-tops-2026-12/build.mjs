import fs from "fs"; import path from "path";
const R="/Users/nadatlohi/dev/Shaklek", OUT=R+"/planning/marketing/fit-guide-tops-2026-12/out";
fs.mkdirSync(OUT,{recursive:true});
const md=fs.readFileSync(R+"/planning/marketing/fit-guide-tops-2026-12/guide-copy-v6.md","utf8");
const IMG={"High-Neck Top":"high-neck-top/high-neck-top-white-front.jpg","Peplum Blouse":"structured-blouse/structured-blouse-white-front-v2-nf.jpg","Tie-Waist Shirt":"utility-shirt/utility-shirt-white-front-v6-nf.jpg","Wrap Shirt":"wrap-top/wrap-shirt-white-long-normal-front.jpg","Oversized Shirt":"oversized-shirt/oversized-shirt-white-front-nf.jpg"};
// PHOTO PER CARD, not per product (fix 2026-12-23): one base photo per top made
// "Longer" / "Sleeves Long" cards show the normal-length or short-sleeve garment.
// The card's own choice picks the combo photo; the photo must show what it says.
function img(t){const c=t.choose||"";const longer=/Length Longer/.test(c), longOnly=/Sleeves Long(?! *;? *or)/.test(c)&&!/Short or Long/.test(c);
 if(t.name==="Wrap Shirt"&&longer) return "wrap-top/wrap-shirt-white-long-longer-front.jpg";
 if(t.name==="Oversized Shirt"&&longer) return "oversized-shirt/oversized-shirt-white-combo-long-longer-front-nf.jpg";
 if(t.name==="Tie-Waist Shirt"&&longer) return "utility-shirt/utility-shirt-white-combo-long-longer-front-v2-nf.jpg";
 if(t.name==="Peplum Blouse"&&longOnly) return "structured-blouse/structured-blouse-white-combo-long-normal-front-v2-nf.jpg";
 return IMG[t.name];}
const SLUG={"High-Neck Top":"high-neck-top","Peplum Blouse":"structured-blouse","Tie-Waist Shirt":"utility-shirt","Wrap Shirt":"wrap-top","Oversized Shirt":"oversized-shirt"};
// parse
const lines=md.split("\n"); const title=lines[0].replace(/^# /,""); const sub=lines.find(l=>/^\*.*\*$/.test(l)).replace(/\*/g,"");
const intro=lines.find(l=>l.startsWith("Choose your shape")); const outro=lines.filter(l=>l.trim()).at(-1);
const shapes=[]; let cur=null, top=null;
for(const l of lines){ if(l.startsWith("## ")){cur={name:l.slice(3),desc:"",tops:[]};shapes.push(cur);continue;}
 if(!cur) continue; const t=l.trim(); if(!t) continue;
 const m=t.match(/^\*\*(.+?)\*\*$/); if(m){top={name:m[1]};cur.tops.push(top);continue;}
 if(t.startsWith("Choose:")){top.choose=t.slice(7).trim();continue;} if(t.startsWith("Why:")){top.why=t.slice(4).trim();continue;}
 if(!cur.tops.length && !cur.desc) cur.desc=t; }
// silhouettes: points (shoulder,bust,waist,hip half-widths)
const SIL={Pear:[30,32,24,46],Hourglass:[40,40,22,40],Rectangle:[36,36,32,36],Round:[34,40,44,40],"Inverted triangle":[48,42,28,28]};
function sil(_,name){const G={Pear:"M60 20 L100 140 L20 140 Z","Inverted triangle":"M20 20 L100 20 L60 140 Z",Rectangle:"M28 20 H92 V140 H28 Z",Hourglass:"M24 20 H96 L66 80 L96 140 H24 L54 80 Z",Round:"M60 18 A42 62 0 1 0 60.01 18 Z"};
 return `<svg viewBox="0 0 120 160" width="150" height="200"><path d="${G[name]}" fill="#f6f2ea" stroke="#9C8445" stroke-width="2" stroke-linejoin="round"/></svg>`;}
const logo=fs.readFileSync(R+"/branding/source/shaklek-logo.svg","utf8").replace(/<\?xml[^>]*>/,"");
const URL=n=>`https://www.shaklek.com/design/${SLUG[n]}?utm_source=instagram&utm_medium=dm&utm_campaign=fit-guide-tops`;
const css=`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&display=swap');
@page{size:1080px 1920px;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;color:#1a1a1a;background:#fff}
.s{width:1080px;height:1920px;padding:50px 56px 36px;display:flex;flex-direction:column;page-break-after:always;overflow:hidden}
.logo svg{height:56px;width:auto;display:block;margin:0 auto}
h1,h2,h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:400}
.top{text-align:center;margin:14px 0 0}.top h1{font-size:56px;line-height:1;white-space:nowrap}.top p{font-size:26px;color:#6b6b6b;margin-top:12px;line-height:1.4}
.shape{margin-top:22px;border-top:1px solid #e9e4da;padding-top:18px}
.head{display:flex;align-items:center;gap:24px;margin-bottom:14px}.head svg{width:60px;height:80px;flex:none}.head h2{font-size:56px;line-height:1}.head p{font-size:24px;color:#6b6b6b;margin-top:6px;line-height:1.35}
.row{display:flex;gap:24px;justify-content:center}
.card{flex:0 0 312px;min-width:0;display:block;color:inherit;text-decoration:none}
.card img{width:100%;height:350px;object-fit:cover;object-position:50% 0%;border-radius:6px;background:#f3efe8;display:block}
.card h3{font-size:32px;font-weight:500;margin:10px 0 2px}
.lab{font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:#9C8445;margin-top:8px}
.card p{font-size:20px;line-height:1.35}
.go{display:inline-block;margin-top:12px;font-size:19px;letter-spacing:.08em;color:#1a1a1a;border-bottom:1px solid #9C8445;padding-bottom:2px}
.foot{font-size:20px;color:#a0a0a0;text-align:center;margin-top:auto;letter-spacing:.06em}
.mini{display:flex;justify-content:center;gap:44px;margin-top:22px}.mini div{display:flex;flex-direction:column;align-items:center;font-size:19px;color:#6b6b6b}.mini svg{width:42px;height:56px;margin-bottom:6px}.end{font-family:"Cormorant Garamond",Georgia,serif;font-size:40px;text-align:center;margin-top:40px}`;
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/“|”/g,'"');
const block=s=>`<div class="shape"><div class="head">${sil(0,s.name)}<div><h2>${s.name}</h2><p>${esc(s.desc)}</p></div></div><div class="row">
${s.tops.map(t=>`<a class="card" href="${URL(t.name)}"><img src="file://${R}/website/public/catalog/${img(t)}"><h3>${esc(t.name)}</h3><div class="lab">Choose</div><p>${esc(t.choose).replace(/Any special request\?: (.+)$/,'Any special request? "$1"')}</p><div class="lab">Why</div><p>${esc(t.why)}</p><span class="go">View the piece &rarr;</span></a>`).join("")}</div></div>`;
const groups=[[0],[1,2],[3,4]];
const all=groups.map((g,gi)=>`<section class="s"><div class="logo">${logo}</div>${gi===0?`<div class="top"><h1>${esc(title.replace(/^Shaklek Fit Guide: /,""))}</h1><p>${esc(intro.replace(/^Choose your shape to see the tops that flatter it and why\. /,""))}</p><div class="mini">${shapes.map(x=>`<div>${sil(0,x.name)}<span>${x.name}</span></div>`).join("")}</div></div>`:""}
${g.map(i=>block(shapes[i])).join("")}${gi===2?`<p class="end">${esc(outro)}</p>`:""}<p class="foot">${gi+1} / 3 · shaklek.com</p></section>`);
const wrap=b=>`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${b}</body></html>`;
fs.writeFileSync(OUT+"/guide.html",wrap(all.join("")));
if(false) for(const f of fs.readdirSync(OUT)) if(/^screen-\d\.(html|png)$/.test(f)) fs.renameSync(OUT+"/"+f, OUT+"/v2-6pages-"+f);
all.forEach((p,i)=>fs.writeFileSync(OUT+`/screen-${i+1}.html`,wrap(p)));
console.log("ok");
