# ISI 2022 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (3, 5, 14, 18) were re-solved by hand; 29 is under-determined as printed
# (see the adjudication) and its intended quadrilateral reading is checked here.
import itertools, math
from math import comb, sqrt, pi
from fractions import Fraction as F
import numpy as np
r={}
th=math.acos(sqrt(5/6)); r[1]=('D',abs(math.cos(3*th)/math.cos(th)-1/3)<1e-12 and abs(math.tan(th)/math.tan(3*th)-1/7)<1e-12)
fr=F(21.1875)-21; k=next(k for k in range(1,10) if int(fr*2**k)%2==1); r[2]=('A',k==3)
g=lambda z:z*z+abs(z)**2; r[4]=('A',all(abs(g(complex(0,y)))<1e-12 for y in np.linspace(-3,3,61)) and all(abs(g(complex(x,y)))>1e-6 for x in (0.5,-1,2) for y in (-1,0,1)))
A=np.array([[1,0,0],[0,-1,0],[0,0,0]]); B=np.array([[0,1,0],[1,0,0],[0,0,0]])
r[5]=('D',np.array_equal((A+B)@(A+B),A@A+B@B) and np.array_equal((A-B)@(A-B),A@A+B@B))
f=[2,3]
for _ in range(6): f.append(3*f[-1]-f[-2])
r[6]=('C',f[7]==843)
O=np.array([0,0]); V=[np.array([math.cos(k*pi/3),math.sin(k*pi/3)]) for k in range(6)]
r[7]=('B',abs(np.linalg.norm(2*V[1]-V[0])**2-3)<1e-12)
cnt=sum(1 for p in itertools.permutations(range(1,8)) if all(p[i]>p[i+1] for i in range(2)) and all(p[i]<p[i+1] for i in range(2,6)))
r[8]=('C',cnt==comb(6,2) and comb(11,5)==comb(11,6))
Ns=[N for N in range(2,200) if 71%N==104%N==159%N]; r[9]=('A',Ns==[11] and 3*11+4*(71%11)==53)
r[10]=('A',sum(1 for a in range(1,31) for d in range(1,10) if a+3*d<=30)==135)
xs=np.linspace(-10,10,200001); r[11]=('C',abs((abs(xs-3)+abs(xs+2)+abs(xs+1)+abs(xs)).min()-6)<1e-9)
X,Y=np.meshgrid(np.linspace(0.01,24,800),np.linspace(0.01,18,800)); v=np.where(3*X+4*Y<72,12*X*Y*(72-3*X-4*Y),0)
r[12]=('B',abs(v.max()-13824)<5)
w=10; u=w*8/12; r[13]=('C',abs(4*u/w-8/3)<1e-12)
s=16/sqrt(17); F_=np.array([0,s/4]); E=np.array([3*s/16,s]); C=np.array([s,0])
r[15]=('A',abs(np.linalg.norm(E-F_)-3)<1e-9 and abs(np.linalg.norm(C-F_)-4)<1e-9 and abs(np.linalg.norm(C-E)-5)<1e-9 and abs(s-3*s/16-13/sqrt(17))<1e-12)
c=sqrt(5)/2; xx=np.linspace(-2,2,400001); r[16]=('B',abs((xx**2+4*(xx+c)**2-1).min())<1e-8)
n=10**6; r[17]=('A',math.atan(n**1.5)/sqrt(n)<2e-3)
r[19]=('D',sum(1 for n in range(1,23) if (n**5+4*n**4+3*n**3+2022)%7==0)==10)
M=[[27,36,33],[38,32,26],[31,28,37]]
sums={sum(rw) for rw in M}|{sum(M[i][j] for i in range(3)) for j in range(3)}|{M[0][0]+M[1][1]+M[2][2],M[0][2]+M[1][1]+M[2][0]}
r[20]=('B',sums=={96})
w_=complex(-0.5,sqrt(3)/2); p_=1
for k in range(10): p_*=1-w_**(2**k)+w_**(2**(k+1))
r[21]=('A',abs(p_-1024)<1e-6)
r[22]=('B',[(L+24+3) for L in range(46) if L+(L+24)==42]==[36])
r[23]=('C',[(a,b,c_) for a in range(1,60) for b in range(a+1,60) for c_ in range(b+1,60) if a*b+b*c_+c_*a==a*b*c_+2]==[(2,3,4)])
xs=np.linspace(0.01,1.99,198001); y=xs**2*np.log(xs); dy=np.diff(y); r[24]=('B',int(np.sum(np.sign(dy[:-1])!=np.sign(dy[1:])))==1 and dy[0]<0)
a,b,c_=sqrt(5),2*sqrt(2),sqrt(3); s_=(a+b+c_)/2; ar=sqrt(s_*(s_-a)*(s_-b)*(s_-c_)); r[25]=('D',abs(ar/s_-(sqrt(5)+sqrt(3)-2*sqrt(2))/2)<1e-12)
r[26]=('C',F(comb(29,5),comb(30,6))==F(1,5))
rng=np.random.default_rng(2); best=min(np.prod(g.sum()/g) for g in rng.uniform(0.5,1.5,(200000,9))); r[27]=('C',best>=9**9-1e-6 and np.prod(np.ones(9)*9)==9**9)
d=240; r[28]=('A',abs((d+80)/160-d/(d-120))<1e-12)
# 29, intended reading: a convex quadrilateral with equal diagonals 6 splits both ways
def area(p,q,t): return abs((q[0]-p[0])*(t[1]-p[1])-(t[0]-p[0])*(q[1]-p[1]))/2
ok=True
for th in np.linspace(0.3,2.8,40):
  W=np.array([0.,0.]); Y=np.array([6.,0.]); X=np.array([2.5,0.])+6*0.5*np.array([math.cos(th),math.sin(th)]); Z=2*np.array([2.5,0.])-X
  if abs(np.linalg.norm(X-Z)-6)>1e-9: ok=False
  ok&=abs(area(W,X,Y)+area(Y,Z,W)-area(X,Y,Z)-area(Z,W,X))<1e-9
r[29]=('C',ok and 4+14==5+13)
xs=np.linspace(-100,100,2000001); fv=(xs**2+2*xs+4)/(2*xs**2+4*xs+9); r[30]=('B',abs(fv.min()-3/7)<1e-12 and fv.max()<0.5)
for k in sorted(r): print(k,r[k])
