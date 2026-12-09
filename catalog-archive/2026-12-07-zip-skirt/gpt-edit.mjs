import fs from "node:fs"; import path from "node:path";
import { createRequire } from "node:module"; const sharp=createRequire("/Users/nadatlohi/dev/Shaklek/website/package.json")("sharp");
const env=fs.readFileSync("/Users/nadatlohi/dev/Shaklek/website/.env.local","utf8");const key=env.match(/^OPENAI_API_KEY=(.*)$/m)[1].trim().replace(/^["']|["']$/g,"");
const [,, inp, out, maskBox, prompt]=process.argv;
const img=await sharp(inp).resize(1024,1536).png().toBuffer();
const [bx,by,bw,bh]=(maskBox==="none"?"0,0,10,10":maskBox).split(",").map(Number); const sx=1024/832, sy=1536/1248;
// mask: transparent where edit allowed
const mask=await sharp({create:{width:1024,height:1536,channels:4,background:{r:0,g:0,b:0,alpha:1}}}).composite([{input:await sharp({create:{width:Math.round(bw*sx),height:Math.round(bh*sy),channels:4,background:{r:0,g:0,b:0,alpha:0}}}).png().toBuffer(),left:Math.round(bx*sx),top:Math.round(by*sy),blend:"dest-out"}]).png().toBuffer();
const fd=new FormData();fd.append("model",process.env.GPT_MODEL||"gpt-image-2");fd.append("prompt",prompt);fd.append("size","1024x1536");fd.append("quality","high");if(process.env.FIDELITY)fd.append("input_fidelity","high");
const refs=(process.env.REFS||"").split(",").filter(Boolean);
if(refs.length){fd.append("image[]",new Blob([img],{type:"image/png"}),"image.png");for(const [k,r] of refs.entries()){const rb=await sharp(r).resize({width:1024,height:1024,fit:"inside"}).png().toBuffer();fd.append("image[]",new Blob([rb],{type:"image/png"}),"ref"+k+".png")}}
else fd.append("image",new Blob([img],{type:"image/png"}),"image.png");if(maskBox!=="none")fd.append("mask",new Blob([mask],{type:"image/png"}),"mask.png");
const r=await fetch("https://api.openai.com/v1/images/edits",{method:"POST",headers:{Authorization:"Bearer "+key},body:fd});
const j=await r.json(); if(!r.ok){console.error(r.status,JSON.stringify(j.error||j).slice(0,400));process.exit(1)}
const b=Buffer.from(j.data[0].b64_json,"base64"); await sharp(b).resize(832,1248).jpeg({quality:94}).toFile(out);
console.log("ok",out,"usage",JSON.stringify(j.usage||{}));
