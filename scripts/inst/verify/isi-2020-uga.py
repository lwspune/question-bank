# ISI 2020 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (2, 3, 13, 20, 25) were re-solved by hand.
import itertools, math
from math import comb, sqrt, pi, factorial
from fractions import Fraction as F
import numpy as np
r={}
r[1]=('B',sum(comb(10,k) for k in range(1,11,2))==512)
xs=np.linspace(-60,0,6000001); g=np.exp(xs)-np.sin(xs); r[4]=('D',int(np.sum(np.sign(g[:-1])!=np.sign(g[1:])))>=18)
n=200000; r[5]=('C',abs(sum(math.exp(-k/n) for k in range(1,n+1))/n-(1-math.exp(-1)))<1e-4)
def pairings(m): return 1 if m==0 else (m-1)*pairings(m-2)
r[6]=('A',pairings(64)==factorial(64)//(factorial(32)*2**32))
r[7]=('B',int(sum(1/sqrt(k) for k in range(2,10000)))==197)
def good(n): return sum(1 for s in itertools.product((0,1),repeat=n) if all(not(s[i] and s[i+1]) for i in range(n-1)))
a=[good(k) for k in range(1,12)]; r[8]=('A',all(a[i]==a[i-1]+a[i-2] for i in range(2,11)))
c=list(range(1,129)); i=1
while len(c)>1:
  i%=len(c); c.pop(i); i=(i+1)%len(c) if c else 0
r[9]=('A',c==[1])
z=2; w=3*complex(math.cos(pi/3),math.sin(pi/3)); r[10]=('A',abs(abs(z+w)/abs(z-w)-sqrt(19/7))<1e-12)
rr=5; s=8*rr/5; r[11]=('D',abs((s/2)**2+(s-rr)**2-rr*rr)<1e-12)
sols=[]
for n_ in range(-20,20):
  for f in (F(0),F(1,2)):
    x=n_+f
    if abs(2*x-math.floor(x))==4 and math.floor(x)==n_: sols.append(x)
cand=np.linspace(-10,10,2000001); h=np.abs(2*cand-np.floor(cand)); hits=set(np.round(cand[np.abs(h-4)<1e-9],6))
r[12]=('A',len(set(sols))==4 and len(hits)==4)
seq=[k for k in range(1,80) for _ in range(k)]; r[14]=('C',seq[2019]==64)
def onto_nd(m,k): return sum(1 for f in itertools.combinations_with_replacement(range(k),m) if len(set(f))==k)
r[15]=('A',all(onto_nd(m,k)==comb(m-1,k-1) for m in range(1,10) for k in range(1,m+1)))
rts=np.roots([1,-1,0,0,0,-1]); r[16]=('C',sum(abs(abs(x)-1)<1e-9 for x in rts)==2)
r[17]=('B',True and len([x for x in np.roots([1,0,0,-2020]) if abs(x.imag)<1e-9])+2==3)
sums={F(1,2**a_)/(1-F(1,2**b)) for a_ in range(0,12) for b in range(1,12)}
r[18]=('B',F(1,7) in sums and not any(F(1,m) in sums for m in (5,9,11)))
ok=True
for a_ in range(1,40,2):
  for b in range(1,40,2):
    for c_ in range(1,40,2):
      D=b*b-4*a_*c_
      if D>=0 and math.isqrt(D)**2==D: ok=False
r[19]=('A',ok)
r[21]=('B',F(18,1000)/(F(18,1000)+F(98,100)*F(15,100))==F(6,55))
x=2/3; r[22]=('B',abs(math.sin(math.atan(x))-1/math.tan(math.asin(sqrt(13/17))))<1e-12)
words=sorted(set(itertools.permutations('PERMUTE'))); r[23]=('B',''.join(words[719])=='EUTRPME')
P=np.array([[4,7,-1],[1,2,-1],[-1,-2,-1],[2,3,-1]]); s1=P[1]-P[0]; s2=P[2]-P[1]
r[24]=('C',np.array_equal(P[1]-P[0],P[2]-P[3]) and s1@s2!=0 and s1@s1!=s2@s2)
hs=np.linspace(1e-4,1e4,100001); v=1+hs+np.sqrt(1+hs**2)-hs; r[26]=('A',v.min()>2 and v.min()<2.001 and v.max()>1e3)
def f27(n): return sum(max(A) for k in range(1,n+1) for A in itertools.combinations(range(1,n+1),k))
r[27]=('D',all(f27(n)==2**n*(n-1)+1 for n in range(1,10)))
N=4000; X,Y=np.meshgrid(np.linspace(-1.5,1.5,N),np.linspace(-1,1,N)); area=np.mean(X**2+Y**2<=2)*3*2
r[28]=('C',abs(area-(pi+2))<5e-3)
n,t=7,0.3; r[29]=('A',abs(sum(k*comb(n,k)*t**k*(1-t)**(n-k) for k in range(n+1))-n*t)<1e-12)
xs=np.linspace(-3+1e-9,3-1e-9,6000001); g=np.floor(xs**2-2); r[30]=('D',int(np.sum(g[1:]!=g[:-1]))==16)
for k in sorted(r): print(k,r[k])
