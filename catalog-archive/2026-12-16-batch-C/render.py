import json,subprocess,os
FF=os.path.expanduser("~/tools/ffmpeg-npm/node_modules/ffmpeg-static/ffmpeg")
SRC="/Users/nadatlohi/Downloads/1BF7B0E6-3C68-49D4-A748-69AEF8266C2A.MP4"
OUT="/Users/nadatlohi/Downloads/C-linen-v2.mp4"
P=json.load(open("plan.json"))
G="scale=in_color_matrix=bt2020:out_color_matrix=bt2020:in_range=tv:out_range=tv,format=gbrp10le,curves=master='0/0 0.12/0.095 0.5/0.49 0.8/0.78 1/0.96',vibrance=intensity=0.12,cas=strength=0.35,scale=in_color_matrix=bt2020:out_color_matrix=bt2020,format=yuv420p10le"
X265=["-c:v","libx265","-preset","fast","-pix_fmt","yuv420p10le","-tag:v","hvc1","-x265-params","colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:log-level=error","-color_primaries","bt2020","-color_trc","arib-std-b67","-colorspace","bt2020nc"]
ev=lambda v:int(v)//2*2
L=open("list.txt","w")
for i,s in enumerate(P["segs"]):
  if s["z"]=="P":
    fn=f"photo2_{round(s['a']*60)}_{s['n']}.mp4"; N=s["n"]
    vf=f"scale=3240:5760:force_original_aspect_ratio=increase,crop=3240:5760,zoompan=z='1+0.10*on/{N}':x='iw/2-(iw/zoom/2)':y='(ih-ih/zoom)*0.35':d={N}:s=2160x3840:fps=60,format=rgb24,curves=master='0/0 0.5/0.56 1/1',scale=in_color_matrix=bt709:out_color_matrix=bt2020:in_range=full:out_range=tv,format=yuv420p10le"
    if not os.path.exists(fn): subprocess.run([FF,"-loglevel","error","-y","-loop","1","-i","/private/tmp/claude-501/s/081312972818/img/7331.png","-frames:v",str(N),"-vf",vf]+X265+["-crf","16","-r","60",fn],check=True)
    L.write(f"file '{fn}'\n"); print(i,"photo",flush=True); continue
  if s["band"]: x0,y0,w0,h0=50,176,2060,3664
  else: x0,y0,w0,h0=0,0,2160,3840
  z=s["z"]; w=ev(w0/z); h=ev(h0/z); x=ev(x0+(w0-w)/2)
  y=ev(min(max(y0+0.36*h0-h/2,y0),y0+h0-h))
  vf=f"crop={w}:{h}:{x}:{y},scale=2160:3840:flags=lanczos,{G}"
  fn=f"seg_{round(s['a']*60)}_{s['n']}_{z}_{int(s['band'])}.mp4"
  if not os.path.exists(fn): subprocess.run([FF,"-loglevel","error","-y","-ss",f"{s['a']:.4f}","-i",SRC,"-frames:v",str(s["n"]),"-an","-vf",vf]+X265+["-crf","16","-r","60",fn],check=True)
  L.write(f"file '{fn}'\n"); print(i,"done z",z,flush=True)
L.close()
def ts(t):h=int(t//3600);m=int(t%3600//60);s=t%60;return f"{h}:{m:02d}:{s:05.2f}"
hdr=open("../subs-A.ass").read().split("[Events]")[0]
caps=P["caps"]; T=P["total"]
ev_=[f"Dialogue: 0,{ts(t)},{ts(caps[i+1][0] if i+1<len(caps) else T-0.05)},Cap,,0,0,0,,{x}" for i,(t,x) in enumerate(caps)]
open("subs-C.ass","w").write(hdr+"[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n"+"\n".join(ev_)+"\n")
A=f"highpass=f=80,arnndn=m=../rnn/sh.rnnn:mix=0.85,agate=threshold=0.003:ratio=3:range=0.2:attack=3:release=180:knee=4,equalizer=f=300:t=q:w=1:g=-3,equalizer=f=4500:t=q:w=1.2:g=3,highshelf=f=10000:g=2,acompressor=threshold=-22dB:ratio=3:attack=5:release=90:makeup=2,deesser,afade=t=out:st={T-0.25:.2f}:d=0.25,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000"
subprocess.run([FF,"-loglevel","error","-y","-f","concat","-safe","0","-i","list.txt","-i","araw.wav","-map","0:v","-map","1:a","-vf","ass=subs-C.ass:fontsdir=../fonts/sub","-af",A]+X265+["-crf","19","-c:a","aac","-b:a","192k","-shortest",OUT],check=True)
print("final ok",flush=True)
