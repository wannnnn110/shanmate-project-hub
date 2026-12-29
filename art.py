from PIL import Image,ImageDraw,ImageFilter
import random, math,numpy as np
random.seed(47)
r=random.random
w,h=3000,640
im=Image.new('RGB',(w,h))
d=ImageDraw.Draw(im)
def mix(a,b,t):
 return tuple(round(v*(1-t)+u*t) for v,u in zip(a,b))
for y in range(h):d.line((0,y,w,y),mix((172,210,206),(255,242,205),min(1,y/400)))
d.ellipse((1970,68,2180,278),fill='#fff2bf')
def curve(points,n):
 if n<2:return points
 a=[]
 for (x,y),(X,Y) in zip(points,points[1:]):
  a.extend([(x,y),((x+X)/2,(y+Y)/2+(r()-.5)*n)])
 return curve(a,n*.56)+[] if False else curve(a+[points[-1]],n*.56)
def pine(x,y,t,col):
 d.line((x,y,x,y-t),col,max(1,int(t/55)))
 for j in range(36):
  a=r()*.75
  b=t*(a*.13+.018)*(.5+r()*.7)*random.choice([-1,1])
  v=y-t+t*a
  d.polygon([(x,v-t*.06),(x+b*.7,v+t*.065),(x+b,v+t*.09),(x,v+t*.07)],col)
def ridge(p,c,n=57,t=0,lit=None):
 pts=curve(p,n)
 d.polygon(pts+[(w,h),(0,h)],c)
 if lit:
  for i in range(0,len(pts)-36,8):
   x,y=pts[i];X,Y=pts[i+35]
   if Y>=y:continue
   q=(X-60-r()*220,Y+r()*140+50)
   d.polygon(pts[i:i+36]+curve([(X,Y),q,(x,y)],28),lit)
 if t:
  for x,y in pts:pine(x,y,t*(.16+r()*.84),c)
def cloud(x,y,b):
 for i in range(13):
  X=x+r()*b;Y=y+14*r()
  a=r()*b*.3
  d.ellipse((X-a,Y-4,X+a,Y+5),'#fff8dc')
cloud(1330,174,490);cloud(2350,94,380)
ridge([(0,320),(900,310),(1400,200),(1580,254),(1870,145),(2040,225),(2350,190),(2730,220),(3000,110)],'#9ebfb4')
ridge([(0,370),(900,320),(1400,300),(1550,330),(1840,233),(1940,253),(2140,183),(2260,161),(2370,110),(2440,144),(2500,140),(2680,235),(3000,180)],'#6c9c94',48,0,'#b4c9aa')
ridge([(0,480),(1350,336),(1530,375),(1730,295),(1900,359),(2130,290),(2370,315),(2620,220),(2800,260),(3000,210)],'#52887e',50,0,'#88aca0')
def mist(y,col):
 global im,d
 m=Image.new('L',im.size);a=ImageDraw.Draw(m)
 for j in range(h):a.line((0,j,w,j),int(max(0,1-abs(y-j)/155)*170))
 im=Image.composite(Image.new('RGB',im.size,col),im,m);d=ImageDraw.Draw(im)
mist(397,'#f5eed3')
ridge([(0,340),(990,304),(1370,357),(1510,398),(1800,442),(2220,540),(2710,550),(3000,560)],'#619586',36,15)
ridge([(0,630),(1350,551),(1780,476),(2200,368),(2460,354),(2660,314),(3000,158)],'#326f68',32,27)
mist(533,'#b2d3bb')
ridge([(0,460),(900,370),(1320,456),(1650,488),(1840,560),(2030,655),(3000,690)],'#34776b',22,40)
ridge([(0,670),(1600,660),(1910,553),(2210,502),(2390,418),(2520,396),(2700,438),(3000,339)],'#245c51',26,29)
ridge([(0,730),(1850,675),(2100,549),(2390,476),(2500,421),(2730,482),(3000,498)],'#58906a',24)
d.polygon([(2050,640),(2360,537),(2280,535),(2315,517),(2500,427),(2340,520),(2410,525),(2418,535),(2180,640)],'#efcf91')
d.line((2500,438,2500,290),'#123e38',5);d.polygon([(2503,289),(2594,316),(2503,339)],'#eb6d36')
ridge([(0,650),(1240,540),(1610,570),(1940,680),(2230,690),(2770,502),(3000,395)],'#113f3a',21,56)
for i in range(100):
 x=2650+r()*350;pine(x,609-(x-2650)*.43,(x-2600)*(.12+.82*r()),'#113f3a')
for i in range(21):pine(1210+r()*360,634,65+r()*162,'#154f46')
for x,y,b in [(1760,110,25),(1810,85,17),(1845,106,13),(1710,96,10)]:
 d.line((x-b,y-b*.32,x-b*.35,y-b*.24,x,y,x+b*.35,y-b*.46,x+b,y-b*.6),'#275b55',4)
a=np.asarray(im).astype(float)
f=np.clip((np.arange(w)-700)/965,0,1);f=(f*f*(3-2*f))[None,:,None]
a=a*f+np.array([228,240,230])*(1-f)
a+=np.random.default_rng(7).normal(0,3.6,(h,w,1))
Image.fromarray(a.clip(0,255).astype('uint8')).save('mountains.jpg',quality=89)
