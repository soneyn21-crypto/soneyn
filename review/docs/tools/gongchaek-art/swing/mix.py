# Swing recordings -> sixteen short takes. python3 mix.py
import numpy as np,subprocess
from scipy.signal import resample_poly,butter,sosfilt
R=44100
def load(i):return np.frombuffer(subprocess.run(["ffmpeg","-v","quiet","-i",f"raw/{i}.wav","-ac","1","-ar",str(R),"-f","f32le","-"],capture_output=True).stdout,np.float32).astype(float)
def swing(i,at=None,speed=1.,before=.075,after=.2,hp=120):
    # one stroke, cut around its loudest moment (at = rough place in seconds when the file holds several)
    x=load(i);e=np.sqrt(np.convolve(x**2,np.ones(882)/882,"same"))
    if at is None:k=int(e.argmax())
    else:
        a,b=int((at)*R),int((at+.35)*R);k=a+int(e[a:b].argmax())
    p=int(before*speed*R);q=int(after*speed*R)
    x=np.pad(x,(p,q));y=x[k:k+p+q]
    if speed!=1:y=resample_poly(y,100,int(round(100*speed)))
    y=sosfilt(butter(2,hp,"high",fs=R,output="sos"),y)
    n=len(y);f=np.ones(n);a=int(.02*R);b=int(n*.5);f[:a]=np.sin(np.linspace(0,np.pi/2,a))**2;f[-b:]=np.cos(np.linspace(0,np.pi/2,b))**2
    y=y*f;return y/np.sqrt((y**2).max()*.5+(y**2).mean()*4)
def mix(*parts):
    n=max(len(p[0]) for p in parts);o=np.zeros(n)
    for y,g in parts:o[:len(y)]+=y*g
    return o
def air(y,f,g):return y+sosfilt(butter(1,f,"high",fs=R,output="sos"),y)*g
blade=[mix((swing(60004,speed=1.12),1),(swing(395264,speed=1),.55)),mix((swing(60003,speed=1.15),1),(swing(395266,speed=1.1),.6)),
       mix((swing(60001,speed=1.18),1),(swing(388281,speed=1),.6)),mix((swing(60002,speed=1.2),1),(swing(391952,speed=.95),.4))]
long=[mix((swing(388281,speed=.85),.5),(swing(352719,after=.25,speed=.95),1),(swing(75541),.2)),mix((swing(380488,3.48,after=.25),1),(swing(75536),.18)),
      mix((swing(380488,2.49,after=.26),1),(swing(395266,speed=.9),.35)),mix((swing(192053,after=.22,speed=.85),1),(swing(60002,speed=.95,after=.25),.7))]
heavy=[mix((swing(391952,speed=.7,after=.25),.3),(swing(59992,speed=.9,after=.26,hp=80),1),(swing(427823,speed=.95,after=.26,hp=80),.7)),mix((swing(388281,speed=.7,after=.25),.4),(swing(60005,speed=.82,after=.27,hp=80),1),(swing(352719,speed=.8,after=.27,hp=80),.7)),
       mix((swing(395266,speed=.7,after=.25),.3),(swing(427823,speed=.85,after=.28,hp=80),1),(swing(402657,speed=.85,after=.25),.45)),mix((swing(395264,speed=.7,after=.25),.3),(swing(60001,speed=.8,after=.28,hp=80),1),(swing(215160,0.,speed=1,after=.2,hp=80),.7))]
full=[mix((swing(380488,2.49,after=.32,hp=80),1),(swing(395264,speed=.85,after=.25),.7),(swing(59992,speed=.8,after=.3,hp=70),.6)),
      mix((swing(380488,3.48,after=.32,hp=80),1),(swing(395266,speed=.85,after=.25),.7),(swing(60005,speed=.75,after=.3,hp=70),.6)),
      mix((swing(427823,speed=.95,after=.32,hp=80),1),(swing(391952,speed=.85,after=.28),.55),(swing(60003,speed=.8,after=.3,hp=70),.6)),
      mix((swing(60002,speed=.85,after=.32,hp=80),1),(swing(388281,speed=.8,after=.25),.7),(swing(352719,speed=.85,after=.3,hp=70),.7))]
for name,set_,tilt,loud in(("blade",blade,2.2,.14),("long",long,2.8,.15),("heavy",heavy,2.6,.16),("full",full,2.8,.18)):
    for i,y in enumerate(set_,1):
        y=air(y,1300,tilt);e=np.sqrt(np.convolve(y**2,np.ones(1764)/1764,"same"));y=y/e.max()*loud*1.6
        y=np.tanh(y*1.15)/1.15;m=np.abs(y).max();y=y*min(1,.92/m)
        f=f"out/swing_{name}_{i}.mp3"
        subprocess.run(["ffmpeg","-v","error","-y","-f","f32le","-ar",str(R),"-ac","1","-i","-","-c:a","libmp3lame","-b:a","96k","-map_metadata","-1",f],input=y.astype(np.float32).tobytes(),check=True)
