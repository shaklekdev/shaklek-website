# Click-music for the trouser options reel. Same recipe as the approved Peplum customizer reel
# (2026-11-15 'video H': synthesised, ours, no licence). Timed on this video (30 fps, 320 frames):
# photo changes at 1.2/2.4/3.6/4.8 s, title FIT 6.0, DETAILS 7.17, CHOOSE YOUR WAY 8.33, CHECK 9.5.
import numpy as np, wave
# video extended by 1 s on the last frame so the final chord can ring out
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
# 1) NO SILENT GAPS (founder 2026-12-09: 'between the clicks an awkward moment with no music'):
# soft chords + a light tick pulse from 0 s, kick + bass from the first change, full groove from 3.6 s.
b0=.6
for k,bt in enumerate(np.arange(0,3.6,1.2)):
    root,ch=[(53,[57,60,64]),(57,[60,64,67]),(50,[53,57,60,64])][k]
    for jj,m in enumerate(ch): add(pad(hz(m),1.35,.09+.02*k),bt+jj*.01,1)  # held chords: no dip between changes
    if bt>=1.2: add(bass(hz(root-12),1.2,.35),bt,1)
t=0.0;i=0
while t<3.6:
    if i%2: add(tap(.4),t,.07+.03*t/3.6)
    if t>=1.2 and i%4==0: add(kick(),t,.3)
    t+=b0/4;i+=1
# 2) each option change = accented click + a climbing piano note, run-up before each
taps=[1.2,2.4,3.6,4.8,6.0,7.167]; notes=[72,74,76,79,81,84]
for k,(t0,m) in enumerate(zip(taps,notes)):
    if k>0:
        for d,g in [(.2,.16),(.1,.22)]: add(tap(.5),t0-d,g)
    add(tap(1),t0,.6); add(piano(hz(m),1.0,.24),t0,1)
    if k>=2: add(kick(),t0,.35)
# 3) GROOVE from 3.6 (beat 0.6 s = 100 bpm, every change lands on a bar)
b=.6; s16=b/4
prog=[(53,[57,60,64]),(57,[60,64,67]),(50,[53,57,60,64]),(58,[62,65,69])]
t=3.6; i=0
while t<9.55:  # rhythm stops ON the home chord
    beat=i%4==0; off=i%4==2
    if beat: add(kick(),t,.55)
    if off: add(snap(),t,.22)
    if not beat: add(tap(.7),t,.20 if i%2 else .13)
    t+=s16; i+=1
for k,bt in enumerate(np.arange(3.6,9.0,1.2)):
    root,ch=prog[k%4]; vel=.12 if bt<8.3 else .16
    add(bass(hz(root-12),1.2,.5),bt,1)
    for j,m in enumerate(ch): add(ep(hz(m),1.3,.12 if bt<8.3 else .16),bt+j*.01,1)
# 4) ENDING v3 (founder: the big hit + sweep was 'not smooth, not natural, too AI'): no hit, no sweep.
# The groove simply continues, the last chord is the HOME chord (F) at the same softness as the others,
# the melody steps down to F, and the whole track fades over the last 1.2 s like a song ending.
# v4 (founder: 'la fin on dirait c'est coupé'): the rhythm stops on the home chord at 9.6 s, the chord
# and the last note ring out naturally (slow decay) into silence before the video ends at 11.67 s.
def ring(freq,L,vel):
    t=np.arange(int(L*sr))/sr; env=np.exp(-t*1.6)*(1-np.exp(-t*400))
    s=np.sin(2*np.pi*freq*t)+.35*np.sin(2*np.pi*2*freq*t)*np.exp(-t*3)+.12*np.sin(2*np.pi*3*freq*t)*np.exp(-t*6)
    return s*(1+.08*np.sin(2*np.pi*4.5*t))*env*vel
# v5 (founder: 'some piano'): an acoustic-style piano voice (stretched partials, two detuned strings,
# per-partial decay, hammer noise) plays the closing phrase: melody steps down, then a ROLLED F major
# chord from the bass up, and one last high F that rings out to silence.
for t0,m in [(8.333,84),(8.633,81),(8.933,79),(9.3,76)]: add(piano(hz(m),1.2,.30),t0,1)
add(kick(),9.6,.25)
for j,m in enumerate([41,53,57,60,64,69]): add(piano(hz(m),2.1-j*.06,.33 if j else .40),9.6+j*.07,1)
add(piano(hz(77),1.6,.28),10.2,1)
# v7 (founder: 'after the 10th second the drop is not natural'): no sudden stop. A soft held F chord
# carries the piano to the end, and the light tick pulse keeps going, fading out to the last frame.
def padl(freq,L,vel):
    t=np.arange(int(L*sr))/sr; env=(1-np.exp(-t*8))*np.exp(-t*.45)
    return (np.sin(2*np.pi*freq*t)+.25*np.sin(4*np.pi*freq*t))*env*vel
for jj,m in enumerate([53,57,60,64]): add(padl(hz(m),2.1,.08),9.6+jj*.01,1)
add(bass(hz(41),2.0,.25),9.6,1)
t=9.6+.15;i=1
while t<11.55:
    g=(11.55-t)/(11.55-9.6)
    if i%2: add(tap(.5),t,.12*g)
    else: add(tap(.4),t,.06*g)
    t+=.15;i+=1
f=int(.6*sr); mix[-f:]*=np.linspace(1,0,f)**1.3
mix=np.tanh(mix*1.2); mix=mix/np.max(np.abs(mix))*.85
st=np.stack([mix,mix],1)
w=wave.open("song.wav","wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((st*32767).astype('<i2').tobytes()); w.close(); print("ok")
