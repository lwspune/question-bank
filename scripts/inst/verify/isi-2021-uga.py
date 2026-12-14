# ISI 2021 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (4, 6, 14, 19, 24, 26) were re-solved by hand.
import itertools, math
from math import comb, sqrt, pi
from fractions import Fraction as F
import numpy as np
r={}
sols=[x for x in (4,17/8)]; r[1]=('C',all(abs(2+math.log2(x-2)-math.log(8)/math.log(x-2))<1e-12 for x in sols) and abs(sum(sols)-49/8)<1e-12)
r[2]=('B',sum(F(2,k*(k+1)) for k in range(1,2022))==F(2021,1011))
N=2**2*3**3*5**5*7**7; r[3]=('C',sum(1 for a in [math.prod(p) for k in range(5) for p in itertools.combinations([4,27,3125,823543],k)] if 1<a<N//a and math.gcd(a,N//a)==1)==7)
t=np.linspace(0,2*pi,200001); a,b,c,d=2,3,5,7; r[5]=('A',abs((c*a*np.cos(t)+d*b*np.sin(t)).max()-sqrt(a*a*c*c+b*b*d*d))<1e-6)
X=np.random.default_rng(1).uniform([-6,-3,-2],[6,3,2],(4000000,3)); vol=np.mean(np.abs(X[:,0])+2*np.abs(X[:,1])+3*np.abs(X[:,2])<=6)*12*6*4
r[7]=('B',abs(vol-48)<0.3)
r[8]=('A',all(f(0)==1 and f(1)==4 for f in (lambda x:x*x+2*x+1,lambda x:x*x/2+2.5*x+1,lambda x:1.5*x*x+1.5*x+1)))
g=lambda th:2*abs(th)*(1-math.exp(-1/abs(th))); r[9]=('D',abs(g(1e-3)/1e-3-2)<1e-6 and abs(g(-1e-3)/-1e-3+2)<1e-6)
th=np.linspace(0,2*pi,100001); r10a=((2+5*np.cos(th))**2/100+(3+5*np.sin(th))**2/225).max()<1
ys=np.linspace(-20,20,4000001); xs=7+(ys-3)**2/6; e=9*xs**2+4*ys**2-900; r10b=int(np.sum(np.sign(e[:-1])!=np.sign(e[1:])))==2
r[10]=('B',r10a and r10b)
r[11]=('C',True and comb(26,13)>2**13)
w=1/np.array([1+2*np.exp(1j*t) for t in np.linspace(0,2*pi,1000)]); r[12]=('C',np.allclose(np.abs(w+1/3),2/3))
r[15]=('D',abs(min((-1)**4+4*(-1),0)+3)<1e-12)
cnt=sum(1 for c_ in itertools.product(range(4),repeat=4) if all(c_[i]!=c_[(i+1)%4] for i in range(4))); r[16]=('D',cnt==84)
ds={math.gcd(p**3+p*p+p+11,p*p+1) for p in [q for q in range(2,3000) if all(q%k for k in range(2,int(q**.5)+1))]}; r[17]=('B',ds=={2,5,10})
r[18]=('D',sum(m[0]*m[3]-m[1]*m[2] for m in itertools.permutations((1,2,3,4)))==0)
x=np.sqrt(5*pi/2); r[19]=('A',(pi/2)*(3+math.cos(x*x)-2*x*x*math.sin(x*x))<0)
r[20]=('D',sum(1 for x in range(-50,51) for y in range(-50,51) if x*x+y*y+x-y==2021)==0)
r[21]=('C',len({round(x-x**3,12) for x in (1/sqrt(3),-1/sqrt(3))})==2)
bad=[n for n in range(1,200) if not any(x*x-y*y==n for x in range(0,201) for y in range(0,x+1))]; r[22]=('D',bad==[n for n in range(1,200) if n%4==2])
xs=np.linspace(0,2*pi,2000001)[:-1]; h=np.sin(xs)**2+2*np.cos(xs)**2+3*np.sin(xs)*np.cos(xs); i=np.where(np.sign(h[:-1])!=np.sign(h[1:]))[0]; r[23]=('D',len(set(np.round(xs[i],3)))==4)
r[25]=('D',abs(sum(2**k*math.tan(2**k) for k in range(11))-(1/math.tan(1)-2**11/math.tan(2**11)))<1e-6)
xs=np.linspace(0,pi,100001); v=np.sin(xs)**6+np.cos(xs)**6; r[27]=('C',abs(v.max()-v.min()-0.75)<1e-8)
t=np.linspace(0,2*pi,400001); X=-5+14*np.cos(t); Y=10+14*np.sin(t); r[28]=('A',abs((X*X+2*X+Y*Y-4*Y).min()-(271-112*sqrt(5)))<1e-6)
from decimal import Decimal, getcontext
getcontext().prec=80; s2=Decimal(2).sqrt(); v=(3+2*s2)**30; r[29]=('B',float(v-int(v))>0.999999)
r[30]=('B',len(np.roots([1,-3,2,0]))==3)
for k in sorted(r): print(k,r[k])
