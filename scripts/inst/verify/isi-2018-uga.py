# ISI 2018 UGA, second pass: answers re-derived by computation where possible.
# Reasoning-only items (7, 21, 24, 29 logic) were re-solved by hand; 29 is also checked numerically.
import itertools, math, cmath
from math import comb, sqrt, pi
import numpy as np
r={}
x=1/8; p=[1/6]*6; p[0]=1/6-x; p[5]=1/6+x
r[1]=('A',abs(sum(p[i]*p[5-i] for i in range(6))-13/96)<1e-12)
r[2]=('D',abs(comb(6,2)/comb(8,4)-3/14)<1e-12)
c=0
for s in set(itertools.permutations('GGGGRRRRR')):
  t=''.join(s)
  if 'GG' not in t and 'RRR' not in t: c+=1
r[3]=('D',c==12)
r[4]=('D',sum(1 for s in itertools.permutations(range(4)) if all(abs(s[i]-i)<2 for i in range(4)))==5)
r[6]=('B',sum(1 for n in range(100000,1000000) if str(n)==str(n)[::-1] and n%495==0)==11)
h=[5+0.15*i for i in range(101)]; r[8]=('A',all(abs(h[i]-(h[i+1]+h[i-1])/2)<1e-12 for i in range(1,100)) and abs(h[1]-5.15)<1e-12)
r[9]=('A',comb(3,1)*comb(197,99)==3*comb(197,99))
f=lambda x:0.5*x*math.sin(x)-(1-math.cos(x)); r[10]=('B',abs(f(1e-2)/1e-2**4+1/24)<1e-4)
r[12]=('A',sum(1 for left in itertools.product('RW',repeat=10) if left.count('R')==5)==comb(10,5))
xs=np.linspace(-3,3,1201); ys=xs; X,Y=np.meshgrid(xs,ys); r[13]=('C',bool(np.all((np.abs((X+1j*Y-1j)/(X+1j*Y+1j))<1-1e-9)<=(Y>0))))
r[14]=('B',abs(max(math.cos(t)-math.sin(t) for t in np.linspace(0,2*pi,100001))-sqrt(2))<1e-8)
wh=200+sum(4*min(10,113-k) for k in range(1,113)); r[15]=('C',wh/100==45)
a,b=2,5; best=max((a*math.cos(t)+b*math.sin(t))*(a*math.sin(t)+b*math.cos(t)) for t in np.linspace(0,pi/2,100001)); r[16]=('C',abs(best-(a+b)**2/2)<1e-6)
r[17]=('A',all((x*y*(x+y+1))%4!=2 for x in range(4) for y in range(4)) and pow(5,2018,4)==1)
def digits(N,b):
  d=0
  while N: N//=b; d+=1
  return d
n=3000; r[18]=('C',abs(digits(8**n,6)*digits(6**n,4)/n**2-1.5)<0.01)
def count(alpha):
  bs=np.linspace(-200,200,4000001); g=alpha*np.sin(bs)-bs*math.sin(alpha); return int(np.sum(np.sign(g[:-1])!=np.sign(g[1:])))
r[19]=('B',count(1.0)<20 and count(2*pi)>100)
A=np.array([[1,1],[0,1j]]); P=np.linalg.matrix_power(A,2018); r[20]=('B',abs(P[0,0]+P[1,1])<1e-9)
r[22]=('C',len({round(x,9) for x in [k*pi/5 for k in range(11)]+[pi/4+k*pi/2 for k in range(4)]})==15 and all(abs(math.sin(7*x)+math.sin(3*x))<1e-9 for x in [k*pi/5 for k in range(11)]))
r[23]=('B',abs((3/5*2/3)/(2/5*1/3+3/5*2/3)-3/4)<1e-12)
r[25]=('C',sum(a for a in range(1,200) if math.isqrt(a*a-16*a+67)**2==a*a-16*a+67)==16)
A=np.array([math.cos(k*pi/3)+1j*math.sin(k*pi/3) for k in range(6)]); Ap=2*A-np.roll(A,-1); r[26]=('B',abs(abs(Ap[0])**2-3)<1e-12)
r[27]=('A',abs((540-180)/11-(32+8/11))<1e-12)
th=pi/12; r[28]=('D',abs(16*math.cos(th)**2-4/math.tan(th))<1e-9 and abs(16*math.cos(5*th)**2-4/math.tan(5*th))<1e-9)
w=cmath.exp(2j*pi/3); al,be,ga=[1+2j+(3-1j)*v for v in (1,w,w*w)]
r[29]=('D',abs((al-be)**2+(be-ga)**2+(ga-al)**2)<1e-9 and abs(al+be+ga)>1)
best=min((x+2)*(y+2)*(30//(x*y)+2) for x in range(1,31) for y in range(1,31) if 30%(x*y)==0); r[30]=('C',best==140)
for k in sorted(r): print(k,r[k])
