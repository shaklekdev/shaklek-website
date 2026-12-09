# Click-music for the PEPLUM options reel (founder 2026-12-09: 'same song for the top for now'), same voices as
# brand-assets/posts-2026-12/06-trouser-video/song.py. Peplum timing (make5.cjs, 30 fps, 330 frames): 3 rounds of
# shuffles at frames 85r+{0,10,21,34}, landings at 85r+49, title CHECK OUR WEBSITE at frame 272.
# Original header: Same recipe as the approved Peplum customizer reel
# (2026-11-15 'video H': synthesised, ours, no licence). Timed on this video (30 fps, 320 frames):
# photo changes at 1.2/2.4/3.6/4.8 s, title FIT 6.0, DETAILS 7.17, CHOOSE YOUR WAY 8.33, CHECK 9.5.
import numpy as np, wave
sr=48000; dur=350/30; n=int(sr*dur); rng=np.random.default_rng(5)
mix=np.zeros(n)
def bp(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); X[(f<lo)|(f>hi)]=0; return np.fft.irfft(X,len(x))
def tap(bright=1.0):
    L=int(.04*sr); t=np.arange(L)/sr
    s=bp(rng.standard_normal(L),800,5000+3000*bright)*np.exp(-t*500)*.7+np.sin(2*np.pi*1100*t)*np.exp(-t*350)*.5
    return s/np.max(np.abs(s))
def kick():
    L=int(.25*sr); t=np.arange(L)/sr; f=55+90*np.exp(-t*30)
    return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*14)
def snap():
    L=int(.12*sr); t=np.arange(L)/sr; s=bp(rng.standard_normal(L),1200,7000)*np.exp(-t*45); return s/np.max(np.abs(s))
def ep(freq,L,vel):
    t=np.arange(int(L*sr))/sr; env=np.exp(-t*2.4)*(1-np.exp(-t*400))
    s=np.sin(2*np.pi*freq*t)+.35*np.sin(2*np.pi*2*freq*t)*np.exp(-t*5)+.12*np.sin(2*np.pi*3*freq*t)*np.exp(-t*9)
    return s*(1+.1*np.sin(2*np.pi*4.5*t))*env*vel
def piano(freq,L,vel):
    t=np.arange(int(L*sr))/sr; out=np.zeros(len(t)); B=.0004
    for k in range(1,9):
        fk=freq*k*np.sqrt(1+B*k*k)
        if fk>16000: break
        a=1/k**1.3; d=.9+.55*k+freq/900
        for det in (-.0006,.0006): out+=a*np.sin(2*np.pi*fk*(1+det)*t)*np.exp(-t*d)
    out*= (1-np.exp(-t*900))
    hl=int(.02*sr); out[:hl]+=bp(rng.standard_normal(hl),1500,6000)*np.exp(-np.arange(hl)/sr*250)*.08
    return out/np.max(np.abs(out))*vel
def pad(freq,L,vel):  # soft held chord: slow attack, slow decay
    t=np.arange(int(L*sr))/sr; env=(1-np.exp(-t*25))*np.exp(-t*.7)
    return (np.sin(2*np.pi*freq*t)+.25*np.sin(4*np.pi*freq*t)+.08*np.sin(6*np.pi*freq*t))*env*vel
def bass(freq,L,vel):
    t=np.arange(int(L*sr))/sr; return (np.sin(2*np.pi*freq*t)+.2*np.sin(4*np.pi*freq*t))*np.exp(-t*3)*(1-np.exp(-t*200))*vel
def add(s,t0,g):
    i=int(t0*sr)
    if i>=n: return
    j=min(n,i+len(s)); mix[i:j]+=s[:j-i]*g
hz=lambda m:440*2**((m-69)/12)

L1=[49/30,134/30,219/30]                 # landings 1.63 / 4.47 / 7.30 s
b=(L1[1]-L1[0])/4                        # beat locked to the landings (~85 bpm)
END=L1[2]+3.5*b   # 9.77 s, video extended to 350 frames                          # 9.07 s = CHECK OUR WEBSITE
def padc(freq,L,vel):
    t=np.arange(int(L*sr))/sr; env=(1-np.exp(-t*25))*np.exp(-t*.7)
    return (np.sin(2*np.pi*freq*t)+.25*np.sin(4*np.pi*freq*t)+.08*np.sin(6*np.pi*freq*t))*env*vel
prog=[(53,[57,60,64]),(57,[60,64,67]),(50,[53,57,60,64]),(58,[62,65,69])]
# 1) bed from 0: held chords every 2 beats (no silent gaps), light tick pulse, kick+bass after landing 1
k=0; t=L1[0]-2*b*1
while t<END-.01:
    if t<0: t+=2*b; k+=1; continue
    root,ch=prog[k%4]; v=.09 if t<L1[1] else .12
    for jj,m in enumerate(ch): add(padc(hz(m),2*b+.2,v),t+jj*.01,1)
    if t>=L1[0]-.01: add(bass(hz(root-12),2*b,.4),t,1)
    t+=2*b; k+=1
add(padc(hz(53),L1[0]+.2,.08),0,1); add(padc(hz(57),L1[0]+.2,.08),0,1)   # opening chord before the grid
# CLEAN v2 (founder 2026-12-09: 'too mixed, not clean, weird'): no tick pulse, no snap, no shuffle clicks.
t=L1[0]
while t<END-.01:
    add(kick(),t,.18); t+=b*2
# 2) every shuffle = a light click; every landing = accented click + climbing piano note

for t0,m in zip(L1,[72,76,79]): add(piano(hz(m),1.0,.2),t0,1)
# FIT selections in the video (frames 190 and 208): a click each, like a tap on the bubble
for f in (49,60,70,134,145,155,219,230,240,251): add(tap(.6),f/30,.3)  # one soft click per panel selection
# 3) closing phrase on piano, rolled F chord on CHECK OUR WEBSITE, held chord + fading pulse to the end
for t0,m in [(L1[2]+b,84),(L1[2]+1.5*b,81),(L1[2]+2*b-.05,79),(END-.25,76)]: add(piano(hz(m),1.2,.30),t0,1)
add(kick(),END,.25)
for j,m in enumerate([41,53,57,60,64,69]): add(piano(hz(m),2.1-j*.06,.33 if j else .40),END+j*.07,1)
add(piano(hz(77),1.6,.28),END+.6,1)
def padl(freq,L,vel):
    t=np.arange(int(L*sr))/sr; env=(1-np.exp(-t*8))*np.exp(-t*.45)
    return (np.sin(2*np.pi*freq*t)+.25*np.sin(4*np.pi*freq*t))*env*vel
for jj,m in enumerate([53,57,60,64]): add(padl(hz(m),dur-END,.08),END+jj*.01,1)
add(bass(hz(41),dur-END,.25),END,1)

f=int(.5*sr); mix[-f:]*=np.linspace(1,0,f)**1.3
mix=np.tanh(mix*1.2); mix=mix/np.max(np.abs(mix))*.6  # softer (founder)
st=np.stack([mix,mix],1)
w=wave.open("song-peplum.wav","wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st*32767).astype('<i2').tobytes()); w.close(); print("ok")
