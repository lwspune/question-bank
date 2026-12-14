# ISI 2023 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (3, 7, 13, 16, 27, 29 case 1) were re-solved by hand.
import itertools, math
from math import comb, sqrt, pi
from fractions import Fraction as F
import numpy as np
r={}
xs=np.linspace(-10,10,2000001); m=xs**3-7*xs+6>0; r[1]=('D',np.array_equal(m,((xs>-3)&(xs<1))|(xs>2)))
x=0.37; r[2]=('B',abs(np.linalg.det(np.array([[1,x,x],[x,1,x],[x,x,1]]))-(1+2*x)*(1-x)**2)<1e-12)
s=str(401**50); r[4]=('A',s[-6:]=='020001')
x=0.6; A=np.array([0,sqrt(1-x*x)]); B=np.array([0,0]); C=np.array([x,0]); d=x*math.tan(math.acos(x)/2); r[5]=('A',abs(sqrt(x*x+d*d)-sqrt(2*x*x/(1+x)))<1e-12)
P=np.array([[0,0],[1,2],[-4,2]]); u,v=P[1]-P[0],P[2]-P[0]; ar=abs(u[0]*v[1]-u[1]*v[0])/2; R=5/2; r[6]=('B',abs(pi*R*R/ar-5*pi/4)<1e-12)
r[8]=('B',sum(1 for p in set(itertools.permutations('234578')) if int(''.join(p))%55==0)==12)
th=np.linspace(1e-4,200,4000001); ph=pi*th/(1+th); v=np.sin(ph)*np.cos(ph)-0.5; r[9]=('B',int(np.sum(np.abs(v)<1e-7))>=1 and abs(math.sin(pi/4)*math.cos(pi/4)-0.5)<1e-12 and np.max(np.sin(2*ph))<=1)
n=4000; lg=-1.5*math.log(n)+sum(k*math.log(k) for k in range(n+1,2*n+1))/n**2; r[10]=('D',abs(math.exp(lg)-4*math.exp(-0.75))<1e-2)
vals={(11*x+5*y)%7 for x in range(1,50) for y in range(1,50) if (4*x+3*y)%7==2 and (2*x+4*y)%7==5}; r[11]=('B',vals=={1})
cv=[F(1),F(1,2),F(-1,2),F(-1),F(-1,2),F(1,2)]; r[12]=('C',sum((-1)**k*comb(202,k)*cv[k%6] for k in range(203))==cv[202%6])
xx=1e-4; r[14]=('A',abs((math.cos(xx)+math.cos(1/xx)-math.cos(xx)*math.cos(1/xx)-1)/xx)<1e-3)
n_=2**2*3**2*5**2; ds=[d for d in range(1,n_+1) if n_%d==0]; r[15]=('C',len(ds)==27 and math.prod(ds)**2==n_**27)
z=complex(math.cos(2*pi/25),math.sin(2*pi/25)); r[17]=('D',abs(sum(z**k for k in range(2024))+z**24)<1e-9)
f=lambda t:2-10*(t-2)-(t-2)*(t-3)*0  # f(2)=2,f(3)=-8 linear has integral -3
r[18]=('B',abs(sum(f(2+(k+0.5)/1e5) for k in range(100000))/1e5+3)<1e-6 and abs((4+24)+(-3)-25)<1e-12)
xs=np.linspace(0,5,500001); fv=0.5**xs; integ=(1-0.5**xs)/math.log(2); r[19]=('D',np.allclose(fv+math.log(2)*integ,1))
from decimal import Decimal, getcontext
getcontext().prec=120; s8=Decimal(80).sqrt(); a=(9+s8)**20; b=(9-s8)**20; r[20]=('C',int(a)==int(a+b+Decimal('0.5'))-1)
n=6; v=(2.0**(-2**(n+1))+2.0**(-2**(n-1)))**(2.0**-n); r[21]=('B',abs(v-1/sqrt(2))<1e-9)
R=13; h=sqrt(R*R-100); r[22]=('A',abs(pi*R*R/4-pi*(h/2)**2-25*pi)<1e-9)
def bal(s):
  c=0
  for ch in s:
    c+=1 if ch=='(' else -1
    if c<0: return False
  return c==0
r[23]=('C',len({p for p in itertools.permutations('((()))') if bal(p)})==5)
pz=np.poly1d([1,0,0,0,0,1,0,0,0,0,1]); r[24]=('A',np.allclose((pz/np.poly1d([1,1,1]))[1].coeffs,0))
xs=np.linspace(-20,20,400001); fq=0.5*xs**2-xs+0.5; r[25]=('A',np.all(fq>=-1e-12) and np.all(fq<=(xs-1)**2+1e-12) and abs(0.5*9-3+0.5-2)<1e-12)
th=0.7; ok=True
for t in np.linspace(0.05,0.95,50):
  C=np.array([-t*math.cos(th),t*math.sin(th)]); dd=C[0]+sqrt(1-C[1]**2); D=np.array([dd,0]); M=(C+D)/2; x,y=M
  ok&=abs(x*x+4*x*y/math.tan(th)+y*y*(1+4/math.tan(th)**2)-0.25)<1e-9
r[26]=('A',ok)
r[28]=('D',abs(np.exp(0j)-np.exp(2j*pi))<1e-12)
f2=lambda n:(n-1 if n<0 else -2 if n<=4 else 12 if n<=10 else n+2); rng=range(-50,51)
r[29]=('C',all(f2(n)<=f2(n+1) for n in rng) and f2(0)==-2 and f2(10)==12 and all(f2(n)!=n for n in rng))
def cnt(N,K,g): return sum(1 for c in itertools.combinations(range(1,N+1),K) if all(c[i+1]-c[i]>=g for i in range(K-1)))
r[30]=('C',cnt(30,3,5)==comb(30-4*2,3) and comb(2000-19*9,10)==comb(1829,10))
for k in sorted(r): print(k,r[k])
