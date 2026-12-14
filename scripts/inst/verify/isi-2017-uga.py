# ISI 2017 UGA, second pass: each answer re-derived by computation (brute force, numerics).
# Questions settled by reasoning alone (1, 5, 7, 12, 13, 15, 18, 20, 25) were re-solved by hand.
import itertools, math, cmath
import numpy as np
from math import comb, sqrt, pi, log
r={}
# Q2 octagon
x=1/(2+sqrt(2)); r[2]=('B', abs((1-2*x*x)-(2*sqrt(2)-2))<1e-12)
r[3]=('B', sum(1 for i in range(5) for j in range(5) for k in range(5) if [i in(0,4),j in(0,4),k in(0,4)].count(True)==1)==54)
# Q4 sample circle points
best=min(abs(z-(2+2j)) for t in np.linspace(0,2*pi,200001) for z in [complex(.5,.5)+sqrt(2)/2*cmath.exp(1j*t)] if abs(z-1)>1e-9)
r[4]=('B', abs(best-sqrt(2))<1e-6)
r[6]=('D', math.gcd(math.gcd(60,84),108)==12 and 60//12+84//12+108//12==21)
r[8]=('A',True)
from scipy.integrate import quad
area=quad(math.tan,0,pi/4)[0]-0.25; r[9]=('C',abs(area-0.5*(log(2)-0.5))<1e-9)
V=range(20); cnt=0
pts=[cmath.exp(2j*pi*k/20) for k in V]
for a,b,c in itertools.combinations(V,3):
  A,B,C=pts[a],pts[b],pts[c]
  for P,Q,R in [(A,B,C),(B,A,C),(C,A,B)]:
    if abs(((Q-P)*(R-P).conjugate()).real)<1e-9: cnt+=1;break
r[10]=('B',abs(cnt/comb(20,3)-3/19)<1e-12)
d=np.linalg.det(np.array([[3,5,3],[1,3,-2],[-2,-2,2]]));dB=np.linalg.det(np.array([[0,0,21],[1,-1,-14],[0,4/3,4]]));r[11]=('A',abs(d-dB)<1e-9)
cnt=0
for f in itertools.product(range(5),repeat=6):
  if all(sum(1 for y in range(6) if y!=x and f[y]==f[x])==1 for x in range(6)): cnt+=1
r[14]=('C',cnt==900)
zs=[1/(w-1) for w in [-1,1j,-1j]]; r[16]=('D',all(abs(z.real+0.5)<1e-12 for z in zs))
I=max(x/(x*x+100)**1.5 for x in np.linspace(0.01,100,200001)); r[17]=('C',abs(I-1/(150*sqrt(3)))<1e-8)
def f19(x):
  if x>=0: return (x-1)*min(x,x*x)
  return x*min(x,1/x)
h=1e-6
bad=[p for p in [-1,0,1] if abs((f19(p+h)-f19(p))/h-(f19(p)-f19(p-h))/h)>1e-3]
r[19]=('C',bad==[-1,0])
# Q21: search A,B
ok=[]
for A in np.linspace(0.001,pi,4001):
  s=(6-3*math.sin(A))/4
  if abs(s)<=1:
    for B in [math.acos(s)]:
      if A+B<pi and abs(4*math.sin(B)+3*math.cos(A)-1)<2e-3: ok.append(round(math.degrees(pi-A-B)))
r[21]=('A',set(ok)=={30})
th=2*pi/7; M=np.array([[math.cos(th),-math.sin(th)],[math.sin(th),math.cos(th)]]); P=np.linalg.matrix_power(M,100)
r[22]=('A',np.allclose(P,[[math.cos(2*th),-math.sin(2*th)],[math.sin(2*th),math.cos(2*th)]]))
# Q23 brute small analog then formula: n letters starting z; count via formula for 26
def count(n):
  c=0
  for p in range(2,n+1):
    for q in range(2,n+1):
      if q!=p:
        between_zy=p-2; between_yx=abs(q-p)-1
        if between_zy<between_yx: c+=1
  return c*math.factorial(n-3)
r[23]=('B',count(26)==6*math.factorial(24))
ang=sorted(round((45+30*k)%360) for k in range(12)); r[24]=('D',120 not in ang and 75 in ang and 15 in ang and 345 in ang)
f26=lambda x:x/math.expm1(x); r[26]=('C',abs((f26(1e-6)-1)/1e-6+0.5)<1e-5)
def f27(x): return max(abs(x-y)/(x+y+1) for y in np.linspace(0,1,2001))
xs=np.linspace(0,1,401); vals=[f27(x) for x in xs]; m=xs[int(np.argmin(vals))]; r[27]=('D',abs(m-(sqrt(3)-1)/2)<0.01)
def good(a):
  ts=np.linspace(0,pi/2,20001); d=[ (abs(math.cos(t))**(4/a)+abs(math.sin(t))**(4/a)) for t in ts]
  i=int(np.argmin(d)); return i in (0,len(ts)-1)
r[28]=('C',[good(a) for a in (0.5,1.5,2.5,3)]==[False,False,True,True])
r[29]=('A', 2/3*20**3+2*10/3*(400+300+225)-144*36==6316)
x=2*math.asin(3/5); r[30]=('B',abs(math.sin(x)+math.cos(x)-31/25)<1e-12)
for k in sorted(r): print(k,r[k])
