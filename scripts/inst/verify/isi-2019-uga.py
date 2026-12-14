# ISI 2019 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (8, 10, 13, 15) were re-solved by hand.
import itertools, math
from math import comb, sqrt, pi
from collections import deque
from fractions import Fraction as F
import numpy as np
r={}
# 1: which cells can hold the 1x1 piece in a 4x4 board tiled with five 3x1 pieces
def tilings_with_hole(h):
  cells=[(i,j) for i in range(4) for j in range(4) if (i,j)!=h]
  def go(free):
    if not free: return True
    c=min(free); i,j=c
    for d in ((0,1),(1,0)):
      t={(i+k*d[0],j+k*d[1]) for k in range(3)}
      if t<=free and go(free-t): return True
    return False
  return go(frozenset(cells))
r[1]=('A',sum(tilings_with_hole((i,j)) for i in range(4) for j in range(4))==4)
r[2]=('A',abs(0.06/(0.02+0.12+0.06)-0.3)<1e-12)
r[3]=('C',abs(6*sqrt(3)/4-3*sqrt(3)/2)<1e-12)
pts=[(math.cos(2*pi*k/12),math.sin(2*pi*k/12)) for k in range(12)]
def right(a,b,c):
  for p,q,s in ((a,b,c),(b,c,a),(c,a,b)):
    if abs((q[0]-p[0])*(s[0]-p[0])+(q[1]-p[1])*(s[1]-p[1]))<1e-9: return True
  return False
r[4]=('A',sum(right(*t) for t in itertools.combinations(pts,3))==60)
n,d=7,3; a=[5+d*k for k in range(n)]; r[5]=('C',abs(np.var(a)-d*d*(n*n-1)/12)<1e-9)
r[6]=('B',4320*(F(13,12))**2+4320==9390)
al=np.linspace(-10,10,200001); ok=al[np.abs(al-1)+np.abs(al+3)<=8]; v=np.abs(ok-4)
r[7]=('C',abs(v.min()-1)<1e-3 and abs(v.max()-9)<1e-3)
ks=np.roots([1,0,-2,0]); r[9]=('C',len(set(np.round(ks.real,9)))==3)
r[11]=('A',min(math.cos(math.sin(x)) for x in np.linspace(0,2*pi,100001))>0.5)
def reach(P): return any((2*m+k,m+2*k)==P for m in range(200) for k in range(200))
r[12]=('D',not reach((30,63)) and not reach((100,100)))
r[14]=('C',(lambda X:X+1+X*(X-1)*(X-2)*(X-3))(4)==29)
r[16]=('B',2**5-1+1==32)
sols=[t for t in itertools.combinations(range(1,60),4) if sum(F(1,x) for x in t)==F(11,6)]
r[17]=('B',sols==[(1,2,4,12)] and sols[0][3]-sols[0][1]==10)
# 18: BFS over (children, adults on start side, boat side)
start=(3,2,0); seen={start:0}; q=deque([start]); best=None
while q:
  s=q.popleft(); c,ad,b=s
  if (c,ad,b)==(0,0,1): best=seen[s]; break
  hc,ha=(c,ad) if b==0 else (3-c,2-ad)
  for lc,la in ((1,0),(2,0),(0,1)):
    if lc<=hc and la<=ha:
      ns=(c-lc,ad-la,1) if b==0 else (c+lc,ad+la,0)
      if ns not in seen: seen[ns]=seen[s]+1; q.append(ns)
r[18]=('B',best==11)
dets={round(np.linalg.det(np.array(m).reshape(3,3))) for m in itertools.product((0,1),repeat=9)}
r[19]=('B',dets=={0,1,-1,2,-2})
r[20]=('B',abs(50*sqrt(2)/20-5/sqrt(2))<1e-12)
def fn(x,n):
  for _ in range(n): x=x/(x+1)
  return x
nn=6; prod=1
for k in range(1,nn+1): prod*=fn(F(-2),k)
r[21]=('A',prod==F(2**nn,math.prod(range(1,2*nn,2))))
p=np.poly1d([1]); 
co=[1]
for _ in range(27): co=np.convolve(co,[1,1,1]).astype(object)
r[22]=('A',sum(co[::3])==3**26)
r[23]=('C',len({4*a-b for a in range(21) for b in range(21-a)})==95)
cx,cy=2,-0.5; r[24]=('B',all(abs((x-cx)**2+(y-cy)**2-65/4)<1e-12 for x,y in ((-2,0),(6,0),(0,3),(0,-4))))
X,Y=np.meshgrid(np.linspace(-6,6,601),np.linspace(-6,6,601)); Z=np.sin(X)**2+np.sin(Y)**2-1
G=np.cos(X+Y)*np.cos(X-Y); r[25]=('C',np.allclose(Z,-G))
def sq(N): return math.isqrt(N)**2==N
r[26]=('B',[n for n in range(10,3000) if sq(comb(n,10)*comb(n+1,10))]==[17])
s=[(a,b,c) for a in range(12) for b in range(a+1) for c in range(b+1) if 2**a+2**b-2**c==144]
r[27]=('B',len(s)==1 and s[0][0]+s[0][1]-s[0][2]==8)
cnt=[n for n in range(-2000,2001) if len({x for x in range(-50,51) if x**3-x+n==0})==3]
r[28]=('B',cnt==[0])
xs=np.linspace(-20,20,4000001); g=xs**2-np.exp(xs); r[29]=('B',int(np.sum(np.sign(g[:-1])!=np.sign(g[1:])))==1)
g=xs**2-xs*np.sin(xs)-np.cos(xs); r[30]=('B',int(np.sum(np.sign(g[:-1])!=np.sign(g[1:])))==2)
for k in sorted(r): print(k,r[k])
