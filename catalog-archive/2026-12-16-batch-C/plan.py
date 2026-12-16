import json
BAND=37.0667
# (start, end, zoom) original times; a gap between consecutive = real cut
SEG=[(0.00,2.90,1),(3.30,5.65,1),(5.65,6.42,1),(6.42,6.95,1.15),(6.95,7.88,1.3),(7.88,12.36,1),(12.36,13.33,1),(13.33,15.66,'P'),(15.66,18.62,1),
(18.62,19.70,1),(19.70,20.72,1.15),(20.72,21.35,1.3),(21.35,22.95,1.45),
(23.70,25.90,1),(25.90,30.45,1),(30.45,32.88,1),
(33.15,33.80,1.15),(33.80,34.47,1.3),(34.47,35.60,1.45),(35.60,BAND,1),(BAND,40.05,1),
(42.08,42.85,1),(42.85,43.28,1.15),(43.28,43.90,1.3),(43.90,46.36,1.45),(46.36,49.95,1),(49.95,54.10,1),
(54.48,55.28,1.15),(55.28,56.10,1.3),(56.10,57.08,1.45),(57.08,60.90,1)]
CAP=[(0,"My clothes felt like plastic"),(1.75,"because they actually were."),(3.30,"The smell stayed"),(4.00,"sometimes even after washing."),
(5.65,"I had acne"),(6.42,"on my back,"),(6.95,"on my chest,"),(7.88,"and all of this made me"),(9.30,"look closely to everything"),(10.52,"that touched my skin"),(11.55,"day and night."),
(12.36,"So I discovered that"),(13.33,"most of my clothes"),(14.20,"are made out of polyester,"),(15.66,"same as this plastic bag,"),(17.17,"even the most expensive ones."),
(18.62,"Polyester is plastic."),(19.70,"It traps the heat,"),(20.72,"the sweat,"),(21.35,"and is made out of petroleum."),
(23.70,"This is not supposed"),(24.78,"to be touching your skin."),(25.90,"Linen, on the other hand,"),(27.10,"has been used as the main fabric"),(28.84,"for underwear for centuries."),
(30.45,"The problem was"),(31.28,"I couldn't find linen that was"),(33.15,"my style,"),(33.80,"my taste,"),(34.47,"or felt like myself."),
(35.60,"So I created Shaklek,"),(BAND,"100% natural linen"),(38.48,"made to your true measurements."),
(42.08,"You choose"),(42.85,"the fit,"),(43.28,"the length"),(43.90,"and every single detail"),(44.90,"that makes you feel like yourself."),
(46.36,"Because we truly believe"),(47.48,"that women shouldn't fit fashion."),(49.10,"Fashion should fit us."),
(49.95,"And after a long hot day"),(51.38,"in Dubai, your shirt"),(52.74,"still feels fresh."),
(54.48,"No itchiness,"),(55.28,"no smell"),(56.10,"and no plastic feeling."),
(57.08,"Comment LINEN"),(57.92,"and get our free guide"),(59.20,"to shirts that fit your body type.")]
FPS=60
segs=[];out=0
for a,b,z in SEG:
  fa=round(a*FPS); n=round(b*FPS)-fa
  segs.append(dict(a=fa/FPS,n=n,d=n/FPS,z=z,band=a>=BAND-0.001,o=out)); out+=n/FPS
def m(t):
  for s in segs:
    if s["a"]-1e-6<=t<s["a"]+s["d"]: return s["o"]+t-s["a"]
  for s in segs:
    if s["a"]>t: return s["o"]
  return out
caps=[(m(t),x) for t,x in CAP]
json.dump(dict(segs=segs,caps=caps,total=out),open("plan.json","w"),indent=0)
print("total",round(out,2),"segments",len(segs))
for i in range(len(caps)-1): assert caps[i][0]<caps[i+1][0],caps[i]
