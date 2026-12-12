import base64
import io
import json
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Arc, Circle, Ellipse, FancyArrowPatch, Polygon, Rectangle
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[1] / 'public' / 'concept-figures.js'
BG, INK, RED, BLUE, RULE = '#fcf8f0', '#322923', '#a2382e', '#36576c', '#ded6c9'
SOFT, COOL = '#f1dacf', '#d8e4e7'
figures = {}
entries = {}
plt.rcParams.update({'font.family':'DejaVu Sans','font.size':10,'mathtext.fontset':'dejavusans'})

def plate(xlim=(-3, 3), ylim=(-1.6, 1.6), equal=True):
    fig, ax = plt.subplots(figsize=(4.5,2.46),dpi=115,facecolor=BG)
    fig.subplots_adjust(left=.035,right=.965,bottom=.065,top=.94)
    ax.set(xlim=xlim,ylim=ylim)
    if equal:
        ax.set_aspect('equal',adjustable='box')
    ax.axis('off')
    return fig,ax

def arrow(ax,a,b,color=INK,dash=False):
    ax.add_patch(FancyArrowPatch(a,b,arrowstyle='-|>',mutation_scale=11,linewidth=1.55,
                                linestyle='--' if dash else '-',color=color,shrinkA=0,shrinkB=0,zorder=3))

def line(ax,*points,color=INK,width=1.6,dash=False):
    ax.plot(*zip(*points),color=color,lw=width,ls='--' if dash else '-',solid_capstyle='round')

def label(ax,x,y,text,color=INK,size=10,ha='center',va='center'):
    ax.text(x,y,text,ha=ha,va=va,fontsize=size,color=color,zorder=5,clip_on=False)

def dot(ax,p,color=RED,open=False,size=24):
    ax.scatter([p[0]],[p[1]],s=size,facecolor=BG if open else color,edgecolor=color,linewidth=1.3,zorder=6)

def patch(ax,coords,fill=SOFT,color=RED,alpha=1):
    ax.add_patch(Polygon(coords,closed=True,facecolor=fill,edgecolor=color,lw=1.45,alpha=alpha))

def grid(ax,xs,ys):
    xmin,xmax=ax.get_xlim(); ymin,ymax=ax.get_ylim()
    for x in xs: line(ax,(x,ymin+.17),(x,ymax-.17),color=RULE,width=.55)
    for y in ys: line(ax,(xmin+.22,y),(xmax-.28,y),color=RULE,width=.55)

def axes(ax):
    xmin,xmax=ax.get_xlim(); ymin,ymax=ax.get_ylim()
    arrow(ax,(xmin+.22,0),(xmax-.2,0));arrow(ax,(0,ymin+.15),(0,ymax-.13))
    label(ax,xmax-.28,-.2,'x');label(ax,.21,ymax-.19,'y')
    label(ax,-.17,-.17,'O',size=8)

def curve(ax,func,start,end,color=RED,width=2):
    x=np.linspace(start,end,420)
    ax.plot(x,func(x),color=color,lw=width,solid_capstyle='round',zorder=4)

def done(fig,key,ids,caption,alt):
    buf=io.BytesIO()
    fig.savefig(buf,format='png',facecolor=BG)
    plt.close(fig)
    im=Image.open(buf).convert('RGB')
    webp=io.BytesIO();im.save(webp,format='WEBP',quality=88,method=6)
    figures[key]=dict(src='data:image/webp;base64,'+base64.b64encode(webp.getvalue()).decode(),caption=caption,alt=alt)
    for id in ids.split():
        if id in entries:raise ValueError(id)
        entries[id]=key

# Logic and sets.
f,a=plate()
patch(a,[(-.95,-.95),(.95,-.95),(.95,.95),(-.95,.95)],SOFT)
for p,t in [((-.95,.95),'A'),((.95,.95),'B'),((.95,-.95),'C'),((-.95,-.95),'D')]:
    dot(a,p);label(a,p[0]+(.19 if p[0]>0 else -.19),p[1]+(.18 if p[1]>0 else -.18),t)
label(a,0,0,'4 cạnh',RED,12)
done(f,'square','0-1','“Hình vuông có bốn cạnh” là một mệnh đề đúng.','Hình vuông ABCD có bốn cạnh.')

f,a=plate(ylim=(-1.55,1.55))
for x,y,t in [(-1.5,.8,'Mệnh đề'),(1.5,.8,'Phủ định'),(-1.5,0,'Đúng'),(1.5,0,'Sai'),(-1.5,-.8,'Sai'),(1.5,-.8,'Đúng')]:
    label(a,x,y,t,RED if y==.8 else INK,11)
line(a,(-2.65,.43),(2.65,.43),color=RED)
line(a,(-2.65,-.42),(2.65,-.42),color=RULE)
line(a,(0,-1.19),(0,1.14),color=RULE)
done(f,'truth','0-2 0-10','Phủ định đổi giá trị chân lý từ đúng sang sai hoặc ngược lại.','Bảng hai dòng: đúng thành sai, sai thành đúng khi phủ định.')

f,a=plate()
a.add_patch(Ellipse((0,0),4.25,2.4,facecolor=COOL,edgecolor=BLUE,lw=1.6))
a.add_patch(Ellipse((-.55,-.08),2.15,1.38,facecolor=SOFT,edgecolor=RED,lw=1.7))
label(a,-.53,-.07,'A',RED,13);label(a,1,.58,'B',BLUE,13)
done(f,'subset','2-6 2-7','A là tập con thực sự của B.','Miền A nằm hoàn toàn bên trong miền B, và B còn phần nằm ngoài A.')

for kind,ids,caption in [
 ('venn','3-2 3-5 129-2','Phần chung tô đỏ là giao của A và B.'),
 ('union','3-1 129-1 129-6','Hợp của A và B gồm toàn bộ phần thuộc ít nhất một tập.'),
]:
    f,a=plate()
    centers=[(-.75,0),(.75,0)]
    radius=1.2
    for cx,cy in centers:
        a.add_patch(Circle((cx,cy),radius,facecolor=SOFT if kind=='union' else 'none',edgecolor='none'))
    if kind=='venn':
        common=Circle(centers[0],radius,fc=SOFT,ec='none')
        a.add_patch(common)
        second=Circle(centers[1],radius,transform=a.transData)
        common.set_clip_path(second)
    for cx,cy in centers:
        a.add_patch(Circle((cx,cy),radius,fill=False,edgecolor=RED,lw=1.5))
    label(a,-1.2,.05,'A',INK,13);label(a,1.2,.05,'B',INK,13)
    if kind=='venn':label(a,0,-1.41,r'$A\cap B$',RED,10)
    done(f,kind,ids,caption,'Hai vòng tròn A và B. '+caption)

f,a=plate()
patch(a,[(-2.2,-1.15),(2.2,-1.15),(2.2,1.15),(-2.2,1.15)],SOFT)
a.add_patch(Circle((0,0),.84,facecolor=BG,edgecolor=BLUE,lw=1.7))
label(a,0,0,'T',BLUE,13);label(a,-1.83,.84,'S',RED,11);label(a,1.44,-.57,r'$S\setminus T$',RED,11)
done(f,'complement','3-4 131-5 134-2','Phần bù của T trong S gồm các phần tử thuộc S nhưng nằm ngoài T.','Miền S được tô màu trừ phần tròn T ở giữa.')

f,a=plate(xlim=(-3.6,3.6),ylim=(-1.2,1.2))
arrow(a,(-3.3,0),(3.3,0))
for x in range(-3,4):
    line(a,(x,-.08),(x,.08),width=1);label(a,x,-.34,str(x),size=8)
line(a,(-1,0),(2,0),color=RED,width=4);dot(a,(-1,0),open=True,size=55);dot(a,(2,0),size=55)
label(a,.5,.47,r'$(-1,\ 2]$',RED,14)
done(f,'interval','3-6','Đầu tròn rỗng loại −1. Đầu tròn đặc giữ 2.','Trục số minh họa khoảng nửa mở từ âm một đến hai, gồm hai.')

f,a=plate(xlim=(-2.9,2.9),ylim=(-1.7,1.7))
grid(a,range(-2,3),range(-1,2));axes(a)
x=np.linspace(-2.55,2.55,100);a.fill_between(x,.5*x,a.get_ylim()[0]+.15,color=SOFT,zorder=1);curve(a,lambda val:.5*val,-2.55,2.55)
label(a,-1.6,-1.24,r'$y\leq x/2$',RED,11)
done(f,'half-plane','5-5','Đường thẳng chia mặt phẳng thành hai nửa. Miền tô là y ≤ x/2.','Đường thẳng y bằng x chia hai và miền nghiệm nằm dưới đường.')

# Angles, circles, and vectors.
for kind,ids,rhs,caption in [
    ('supplement','9-7 67-12',(-2,0),'Hai góc kề bù có tổng 180°.'),
    ('complement-angle','9-8',(0,1.38),'Hai góc phụ nhau có tổng 90°.'),
]:
    f,a=plate(xlim=(-3.1,3.1),ylim=(-.8,1.8))
    o=(0,0);b=(1.4,1.22)
    for p in ((2.1,0),b,rhs):arrow(a,o,p)
    a.add_patch(Arc(o,1.25,1.25,theta1=0,theta2=41,color=RED,lw=1.7))
    a.add_patch(Arc(o,1.32,1.32,theta1=41,theta2=180 if rhs[0]<0 else 90,color=BLUE,lw=1.7))
    label(a,.9,.23,'α',RED);label(a,(-.37 if rhs[0]<0 else .29),(.67 if rhs[0]<0 else .93),'β',BLUE);label(a,0,-.22,'O')
    done(f,kind,ids,caption,'Hai góc α và β có chung một cạnh. '+caption)

f,a=plate(xlim=(-2.1,2.1),ylim=(-1.46,1.46))
axes(a)
a.add_patch(Circle((0,0),1,fill=False,ec=RED,lw=1.85))
p=(.8,.6);arrow(a,(0,0),p,BLUE);dot(a,p)
line(a,p,(p[0],0),color=BLUE,dash=True)
label(a,1.18,.66,'P',RED);label(a,-.97,.13,'−1',size=8);label(a,1,-.17,'1',size=8)
label(a,.37,.38,'1',BLUE,9)
done(f,'unit-circle','9-9 67-7 67-8','Đường tròn đơn vị có tâm O và bán kính 1. Nửa phía trên là nửa đường tròn đơn vị.','Đường tròn tâm O bán kính một trong hệ trục Oxy.')

f,a=plate()
patch(a,[(-2,-.85),(2,-.85),(-.48,1.15)],BG,INK)
for p,text in [((-2,-.85),'A'),((2,-.85),'B'),((-.48,1.15),'C')]:
    dot(a,p); label(a,p[0]+(.16 if p[0]>0 else -.16),p[1]+(.21 if p[1]>0 else -.23),text)
theta=np.degrees(np.arctan2(2,1.52))
a.add_patch(Arc((-2,-.85),1.5,1.5,theta1=0,theta2=theta,color=RED,lw=1.7))
label(a,-1.02,-.49,'α',RED,12)
done(f,'included-angle','12-1','Góc α nằm giữa hai cạnh AB và AC.','Tam giác ABC với cung đỏ tại đỉnh A giữa hai cạnh AB và AC.')

for kind,ids,caption in [
    ('circum','11-7 52-6','Đường tròn ngoại tiếp đi qua ba đỉnh của tam giác.'),
    ('incircle','11-8','Đường tròn nội tiếp tiếp xúc với cả ba cạnh của tam giác.'),
]:
    f,a=plate()
    angles=np.array([90,210,330])*np.pi/180
    corners=np.column_stack([1.14*np.cos(angles),1.14*np.sin(angles)])
    patch(a,corners,BG,INK)
    a.add_patch(Circle((0,0),1.14 if kind=='circum' else .57,ec=RED,fill=False,lw=1.8))
    dot(a,(0,0),BLUE);label(a,.16,.04,'O',BLUE,8)
    for i,p in enumerate(corners):
        dot(a,p);label(a,p[0]*1.18,p[1]*1.18,'ABC'[i],size=9)
    done(f,kind,ids,caption,'Tam giác ABC và một đường tròn tâm O. '+caption)

f,a=plate()
o=(-1.6,-.68);p=(1.58,.72)
line(a,(-2.35,-1.0),(2.42,1.09),color=RULE,dash=True)
arrow(a,o,p,RED)
dot(a,o,BLUE);label(a,-1.78,-.94,'A');label(a,1.68,1.0,'B')
label(a,-.12,.57,r'$\overrightarrow{AB}$',RED,15)
done(f,'vector','14-1 14-3 14-4 26-3','Mũi tên AB biểu diễn vectơ có điểm đầu A, điểm cuối B. Độ dài là khoảng cách AB.','Mũi tên đỏ hướng từ A đến B, nằm trên đường thẳng qua A và B.')

f,a=plate()
o=(-1.9,-.86);u=(1.85,.38);v=(.65,1.03)
p=tuple(np.array(o)+u);q=tuple(np.array(o)+v);r=tuple(np.array(p)+v)
patch(a,[o,p,r,q],SOFT,RULE,.6)
arrow(a,o,p,BLUE);arrow(a,o,q,BLUE);arrow(a,o,r,RED)
line(a,p,r,color=BLUE,dash=True);line(a,q,r,color=BLUE,dash=True)
label(a,-1.05,-.82,r'$\vec u$',BLUE);label(a,-1.88,-.14,r'$\vec v$',BLUE);label(a,-.24,.53,r'$\vec u+\vec v$',RED,11)
done(f,'vector-sum','16-1 16-4 16-5 153-13 153-15','Đường chéo xuất phát từ gốc chung biểu diễn tổng hai vectơ. Đường đi nối tiếp hai cạnh cho cùng kết quả.','Hình bình hành có hai cạnh xanh cùng gốc và đường chéo đỏ biểu diễn tổng.')

f,a=plate()
arrow(a,(-1.72,-.63),(1.7,-.63),RED);arrow(a,(1.7,.6),(-1.72,.6),BLUE)
label(a,0,-1.0,r'$\vec u$',RED,12);label(a,0,1.0,r'$-\vec u$',BLUE,12)
done(f,'opposite','14-7 16-3 153-11 153-12','Hai vectơ đối có cùng độ dài và ngược hướng.','Hai mũi tên song song cùng độ dài, một hướng phải và một hướng trái.')

f,a=plate(xlim=(-3.4,3.4),ylim=(-1.8,1.8));grid(a,range(-3,4),range(-1,2));axes(a)
p=(2,1);dot(a,p)
line(a,(2,0),p,color=BLUE,dash=True);line(a,(0,1),p,color=BLUE,dash=True)
label(a,2,-.23,'2',BLUE,9);label(a,-.2,1,'1',BLUE,9);label(a,2.38,1.22,'P(2, 1)',RED,10)
done(f,'coordinates','9-10 22-1 22-4 26-4','Điểm P có hoành độ 2 và tung độ 1.','Hai đường chiếu của P lên trục Ox tại 2 và Oy tại 1.')

# Functions and calculus.
for kind,ids,func,limits,domain,equation,caption in [
 ('line','35-5 46-7 136-5',lambda x:.56*x+.38,(-3,3),(-2.5,2.5),r'$y=0.56x+0.38$','Đồ thị hàm bậc nhất là đường thẳng. Hệ số góc cho biết độ thay đổi của y khi x tăng 1 đơn vị.'),
 ('increase','35-6 146-9',lambda x:.105*x**3+.27*x,(-3,3),(-2.45,2.45),r'$y=f(x)$','Trên khoảng đồng biến, giá trị f(x) tăng khi x tăng.'),
 ('decrease','35-7 146-10',lambda x:-.105*x**3-.27*x,(-3,3),(-2.45,2.45),r'$y=f(x)$','Trên khoảng nghịch biến, giá trị f(x) giảm khi x tăng.'),
 ('constant','146-8',lambda x:np.ones_like(x),(-3,3),(-2.5,2.5),r'$y=1$','Đồ thị của hàm hằng y = 1 là đường thẳng nằm ngang.'),
 ('exp','111-1',lambda x:2**x,(-3,3),(-2.55,1.38),r'$y=2^x$','Hàm mũ y = 2ˣ đi qua (0, 1) và đồng biến trên ℝ.'),
 ('log','111-2',lambda x:np.log2(x),(-1.65,3.6),(.23,3.18),r'$y=\log_2 x$','Hàm y = log₂ x có miền xác định x > 0 và đi qua (1, 0).'),
]:
    f,a=plate(xlim=limits,ylim=(-1.8,2.8) if kind=='exp' else (-2.28,2.28),equal=False)
    grid(a,range(-3,4),range(-2,3));axes(a)
    curve(a,func,*domain)
    if kind=='exp': dot(a,(0,1))
    if kind=='log': dot(a,(1,0))
    label(a,limits[1]-.45,1.72,equation,RED,11,ha='right')
    done(f,kind,ids,caption,caption)

f,a=plate(xlim=(-3,3),ylim=(-.83,3.23),equal=False)
grid(a,range(-2,3),range(0,4));axes(a)
curve(a,lambda x:.59*x*x-.35,-2.38,2.38)
line(a,(0,-.55),(0,2.94),color=BLUE,dash=True);dot(a,(0,-.35))
label(a,.38,-.52,'I',RED,11);label(a,-1.64,2.78,r'$y=ax^2+b$',RED,11)
done(f,'parabola','37-1 37-2 37-4 37-5 151-0','Đỉnh I nằm trên trục đối xứng của parabol.','Parabol mở lên, đỉnh I và trục đối xứng qua I.')

f,a=plate(xlim=(-3.7,3.7),ylim=(-1.65,1.65),equal=False)
axes(a)
x=np.linspace(-3.2,3.2,350)
curve(a,np.sin,-3.2,3.2,RED);curve(a,np.cos,-3.2,3.2,BLUE)
label(a,-2.35,1.32,r'$y=\cos x$',BLUE,10);label(a,2.2,1.35,r'$y=\sin x$',RED,10)
for x,t in [(-np.pi,r'$-\pi$'),(np.pi,r'$\pi$')]:
    line(a,(x,-.08),(x,.08),width=1);label(a,x,-.24,t,size=8)
done(f,'sine','71-1 71-2 71-6','Các đồ thị sin và cos lặp lại sau mỗi 2π.','Hai đường hình sin và cosin phân biệt bằng màu và nhãn.')

f,a=plate(xlim=(-2.75,2.75),ylim=(-1.9,2.2),equal=False)
axes(a)
t=np.linspace(-2.15,2.15,250);base=lambda x:.36*x*x-.48
p=(.64,base(.64));q=(1.56,base(1.56))
curve(a,base,-2.15,2.15,RED)
tangent=lambda x:p[1]+.72*p[0]*(x-p[0])
secant=lambda x:p[1]+(q[1]-p[1])/(q[0]-p[0])*(x-p[0])
curve(a,tangent,-1.9,2.24,BLUE,1.55)
a.plot(t[t>=-.6],secant(t[t>=-.6]),ls='--',color=INK,lw=1.45)
dot(a,p);dot(a,q)
label(a,.65,-.55,'P',RED,9);label(a,1.74,.19,'Q',INK,9)
label(a,-1.65,-1.19,'Tiếp tuyến',BLUE,9);label(a,1.91,1.55,'Cát tuyến',INK,9)
done(f,'derivative','136-1 136-4 150-2','Đạo hàm tại P là hệ số góc của tiếp tuyến. Cát tuyến đi qua hai điểm P, Q.','Đường cong đỏ, tiếp tuyến xanh tại P và cát tuyến nét đứt đi qua P, Q.')

f,a=plate(xlim=(-3.1,3.1),ylim=(-2.15,2.15),equal=False)
grid(a,range(-3,4),range(-2,3));axes(a)
for start,end in ((-2.7,-.46),(.46,2.7)):curve(a,lambda x:1/x,start,end)
line(a,(-2.8,0),(2.78,0),color=BLUE,dash=True)
line(a,(0,-1.95),(0,1.93),color=BLUE,dash=True)
label(a,1.75,1.35,r'$y=1/x$',RED,12);label(a,-2.11,1.3,r'$x=0$',BLUE,9);label(a,2.21,-.24,r'$y=0$',BLUE,9)
done(f,'asymptotes','111-5 149-0 149-1 149-2 150-6','Với y = 1/x, đường x = 0 là tiệm cận đứng và y = 0 là tiệm cận ngang.','Hai nhánh của đồ thị y bằng một chia x tiến gần hai trục.')

f,a=plate(xlim=(-3.3,3.3),ylim=(-2.55,2.55),equal=False)
axes(a)
line(a,(-2.32,-2.32),(2.32,2.32),color=BLUE,dash=True)
for s,e in [(-2.68,-.69),(.69,2.68)]:curve(a,lambda x:x+1/x,s,e)
label(a,-1.56,1.78,r'$y=x+1/x$',RED,11);label(a,1.85,-.16,r'$y=x$',BLUE,9)
done(f,'slant','149-3','Đường thẳng y = x là tiệm cận xiên của đồ thị y = x + 1/x.','Hai nhánh đỏ tiến gần đường xanh nét đứt y bằng x khi x ra xa gốc.')

f,a=plate(xlim=(-2.5,2.6),ylim=(-.75,3.2),equal=False)
axes(a)
fun=lambda x:.57*x+.77
curve(a,fun,-1.25,2.29)
dot(a,(.95,fun(.95)),open=True,size=48);dot(a,(.95,2.26),BLUE)
line(a,(.95,0),(.95,2.26),color=BLUE,dash=True)
label(a,.95,-.29,'a',BLUE,9);label(a,1.42,2.28,'f(a)',BLUE,10);label(a,1.75,1.09,'Giới hạn',RED,9)
done(f,'limit','101-1 101-2 104-3 104-4','Giới hạn tại a vẫn tồn tại dù f(a) khác giá trị mà đồ thị tiến tới.','Điểm rỗng trên đường thẳng và điểm đặc phía trên cùng hoành độ a.')

f,a=plate(xlim=(-.56,3.15),ylim=(-.55,2.85),equal=False);axes(a)
fun=lambda x:.33*x*x+.42
curve(a,fun,-.32,2.52)
x=np.linspace(.59,2.09,130)
a.fill_between(x,0,fun(x),color=SOFT,zorder=1)
for z,t in [(.59,'a'),(2.09,'b')]:
    line(a,(z,0),(z,fun(z)),color=RED,dash=True);label(a,z,-.24,t,RED)
label(a,1.38,.44,r'$\int_a^b f(x)\,dx$',RED,13)
done(f,'integral','165-1 165-4 167-2','Khi f(x) ≥ 0 trên [a, b], tích phân bằng diện tích miền tô màu.','Miền đỏ nhạt nằm dưới đồ thị và giữa hai đường thẳng x bằng a và x bằng b.')

# Geometry and conics.
f,a=plate(xlim=(-2.8,2.8),ylim=(-1.65,1.65))
a.add_patch(Circle((0,0),1.16,ec=RED,fill=False,lw=1.9))
p=(.93,np.sqrt(1.16**2-.93**2));dot(a,(0,0));dot(a,p)
line(a,(0,0),p,color=RED);label(a,-.19,-.17,'O');label(a,1.13,.78,'P');label(a,.5,.22,'r',RED)
line(a,(-1.16,0),(1.16,0),color=BLUE,dash=True)
done(f,'circle','52-1 52-2 52-3','Mọi điểm trên đường tròn tâm O cách O một khoảng bằng bán kính r.','Đường tròn tâm O với bán kính OP và đường kính nét đứt.')

f,a=plate()
a.add_patch(Circle((-.38,0),1.07,ec=RED,fill=False,lw=1.85))
p=(.69,0);line(a,(-.38,0),p,color=RED);line(a,(.69,-1.36),(.69,1.38),color=BLUE)
line(a,(.51,0),(.51,.18),(.69,.18),color=INK,width=1)
dot(a,p);label(a,-.51,-.19,'O');label(a,.88,.11,'T',RED);label(a,1.36,.99,'Tiếp tuyến',BLUE,9)
done(f,'tangent','52-4','Tiếp tuyến tại T vuông góc với bán kính OT.','Một đường thẳng đứng tiếp xúc với đường tròn ở T. Dấu vuông cho biết góc tại T bằng 90 độ.')

f,a=plate()
a.add_patch(Ellipse((0,0),4.06,2.04,ec=RED,fill=False,lw=1.9))
line(a,(-2.03,0),(2.03,0),color=BLUE,dash=True)
line(a,(0,-1.02),(0,1.02),color=BLUE,dash=True)
c=np.sqrt(2.03**2-1.02**2)
for x,l in [(-c,'F₁'),(c,'F₂')]:
    dot(a,(x,0));label(a,x,-.25,l,RED)
label(a,0,1.34,'Trục lớn và trục nhỏ',BLUE,9)
done(f,'ellipse','54-4 54-9 97-5','Elip có hai tiêu điểm F₁, F₂. Trục lớn đi qua cả hai tiêu điểm.','Elip đỏ, hai trục xanh nét đứt và hai tiêu điểm trên trục nằm ngang.')

f,a=plate(xlim=(-3.2,3.2),ylim=(-1.8,1.8))
for sign in (-1,1):
    t=np.linspace(-1.26,1.26,300)
    a.plot(sign*np.cosh(t),.78*np.sinh(t),color=RED,lw=2)
    dot(a,(sign,0))
    line(a,(-1.9,-sign*1.48),(1.9,sign*1.48),color=BLUE,dash=True)
label(a,-1,-.23,'A₁');label(a,1,-.23,'A₂')
done(f,'hyperbola','54-11','Hypebol có hai nhánh tách rời; A₁ và A₂ là hai đỉnh.','Hai nhánh đỏ nằm hai phía của gốc, tiếp cận các đường tiệm cận nét đứt.')

f,a=plate()
for coords,style in [([(-2.35,-.72),(1.2,-.72),(2.34,.22),(-1.2,.22)],SOFT),([(-2.35,.38),(1.2,.38),(2.34,1.31),(-1.2,1.31)],COOL)]:
    patch(a,coords,style,BLUE)
label(a,-1.99,-.5,'Q',RED);label(a,-1.99,.65,'P',BLUE)
done(f,'parallel-planes','93-1','Hai mặt phẳng song song không có điểm chung.','Hai hình bình hành biểu diễn hai mặt phẳng P và Q song song.')

f,a=plate(xlim=(-3.05,3.05),ylim=(-1.75,1.75))
plane=[(-2.32,-1.0),(1.45,-1.0),(2.45,-.1),(-1.3,-.1)]
patch(a,plane,COOL,BLUE)
o=(.15,-.56);p=(.15,1.26)
line(a,o,p,color=RED,dash=True)
line(a,o,(.37,-.56),(.37,-.32),color=INK,width=1)
dot(a,o,BLUE);dot(a,p)
label(a,.36,1.24,'P',RED);label(a,.09,-.81,'H',BLUE);label(a,-1.9,-.79,'(α)',BLUE)
done(f,'projection','118-1 120-1 120-2 124-1','H là hình chiếu vuông góc của P lên (α). Độ dài PH là khoảng cách từ P đến (α).','Điểm P phía trên mặt phẳng và đường vuông góc màu đỏ nối P đến chân chiếu H.')

f,a=plate()
base=[(-1.49,-.9),(.98,-.9),(1.69,-.27),(-.75,-.27)]
delta=(-.22,1.56);top=[(x+delta[0],y+delta[1]) for x,y in base]
for ix in (0,1,2):line(a,base[ix],top[ix],color=BLUE)
line(a,base[3],top[3],color=BLUE,dash=True)
patch(a,[base[1],base[2],top[2],top[1]],COOL,BLUE)
patch(a,top,SOFT,RED)
line(a,base[0],base[1],base[2],color=INK)
line(a,base[0],base[3],base[2],color=BLUE,dash=True)
line(a,base[0],top[2],color=RED,dash=True)
done(f,'prism','94-1 116-5 122-5 122-6 127-3','Hai đáy của lăng trụ song song và bằng nhau. Mặt bên được tô xanh.','Hình lăng trụ có mặt đáy phía trên màu đỏ nhạt và mặt bên màu xanh.')

f,a=plate()
base=[(-1.6,-1.07),(.93,-1.07),(1.76,-.39),(-.65,-.39)]
p=(.08,1.35);o=(.08,-.73)
patch(a,base,SOFT,RED)
for i,q in enumerate(base):line(a,p,q,color=BLUE,dash=i==3)
line(a,p,o,color=RED,dash=True)
dot(a,p,BLUE);dot(a,o,RED)
label(a,.27,1.28,'S',BLUE);label(a,.26,-.71,'H',RED)
done(f,'pyramid','86-9 124-6 127-2','Đường cao SH là đoạn vuông góc từ đỉnh S xuống mặt phẳng đáy.','Hình chóp có đỉnh S và đoạn nét đứt SH tới chân đường cao.')

f,a=plate()
a.add_patch(Circle((0,0),1.25,facecolor=SOFT,edgecolor=RED,lw=1.65))
a.add_patch(Ellipse((0,0),2.5,.82,fill=False,edgecolor=RED,lw=1.05,linestyle='--'))
dot(a,(0,0),BLUE);label(a,-.16,-.21,'O',BLUE)
p=(.94,.82);dot(a,p,RED);line(a,(0,0),p,color=BLUE)
label(a,1.08,.98,'P',RED);label(a,.39,.55,'R',BLUE,11)
done(f,'sphere','174-1 174-2 174-4','Mọi điểm P trên mặt cầu tâm O thỏa mãn OP = R.','Phác họa mặt cầu có tâm O, bán kính OP và đường xích đạo nét đứt.')

f,a=plate()
o=(-.1,-.28)
for b,t,dx,dy in [((2.24,-.28),'x',.18,-.04),((-.1,1.25),'z',.13,.1),((-1.85,-1.27),'y',-.13,-.02)]:
    arrow(a,o,b);label(a,b[0]+dx,b[1]+dy,t)
p=(1.22,.65);dot(a,p);arrow(a,o,p,RED)
label(a,-.19,-.46,'O');label(a,1.47,.9,'P(x, y, z)',RED,9)
done(f,'axes3','153-1 155-4 155-5 156-4 156-9','Ba trục Ox, Oy, Oz tạo hệ tọa độ không gian. Mũi tên đỏ là vectơ vị trí OP.','Ba trục tọa độ không gian và vectơ từ gốc O đến điểm P.')

# Statistics and probability.
for kind,ids,data,selected,caption in [
    ('median','31-2 31-5',(1,5,9),5,'Dãy 1, 5, 9 đã sắp thứ tự. Giá trị đứng giữa là trung vị 5.'),
    ('mean','31-1 161-5',(2,4,6),4,'Số trung bình của 2, 4, 6 là (2 + 4 + 6)/3 = 4.'),
    ('outlier','31-10 33-6 160-11',(2,3,5,6,16),16,'Giá trị 16 nằm cách xa phần lớn dữ liệu. Đây là một điểm cần kiểm tra.'),
]:
    f,a=plate(xlim=(-.5,max(data)+.8),ylim=(-.85,1.28),equal=False)
    arrow(a,(0,0),(max(data)+.51,0),INK)
    for value in data:
        dot(a,(value,0),RED if value==selected else BLUE,size=54 if value==selected else 30)
        label(a,value,-.29,str(value),RED if value==selected else INK,11)
    word={'median':'Trung vị','mean':'Số trung bình','outlier':'Giá trị xa cụm'}[kind]
    line(a,(selected,.12),(selected,.69),color=RED,dash=True)
    label(a,selected,.92,word,RED,12,ha='right' if kind=='outlier' else 'center')
    done(f,kind,ids,caption,caption)

f,a=plate(xlim=(0,13),ylim=(-.55,1.7),equal=False)
a.add_patch(Rectangle((4,.4),4,.59,facecolor=SOFT,edgecolor=RED,lw=1.65))
line(a,(2,.69),(4,.69),color=BLUE);line(a,(8,.69),(11,.69),color=BLUE)
for x in (2,6,11):line(a,(x,.45),(x,.94),color=BLUE if x!=6 else RED)
for x,t in [(2,'Min'),(4,'Q₁'),(6,'Q₂'),(8,'Q₃'),(11,'Max')]:label(a,x,-.01,t,size=10)
arrow(a,(4,1.33),(7.9,1.33),RED);label(a,6,1.55,'IQR',RED,10)
done(f,'boxplot','31-4 31-6 33-1 33-2 84-3 160-1 160-2 160-3 160-4','IQR = Q₃ − Q₁ là độ rộng của hộp. Khoảng biến thiên là Max − Min.','Biểu đồ hộp đánh dấu Min, Q một, Q hai, Q ba và Max.')

f,a=plate(xlim=(-.35,4.65),ylim=(-.85,4.8),equal=False)
arrow(a,(0,0),(4.49,0));arrow(a,(0,0),(0,4.58))
for i,(n,s) in enumerate(zip((2,4,3),('0–10','10–20','20–30')),1):
    a.add_patch(Rectangle((i-.28,0),.75,n,fc=SOFT,ec=RED,lw=1.4));label(a,i+.095,n+.2,str(n),RED,9)
    label(a,i+.095,-.33,s,INK,8)
label(a,.07,4.56,'Tần số',BLUE,8,ha='left')
done(f,'frequency','31-8 31-9 82-3 82-4 82-5','Cột cao hơn biểu thị tần số lớn hơn. Nhóm 10–20 có tần số 4.','Ba cột tần số lần lượt là 2, 4 và 3 cho ba nhóm.')

f,a=plate(xlim=(-3.25,3.25),ylim=(-1.75,1.75),equal=False)
o=(-2.5,0)
for mid,end1,end2,prefix in [((-.55,.84),(1.46,1.46),(1.46,.42),'N'),((-.55,-.84),(1.46,-.42),(1.46,-1.46),'S')]:
    line(a,o,mid,color=RED);dot(a,mid,RED)
    for b,t in [(end1,'N'),(end2,'S')]:
        line(a,mid,b,color=BLUE);dot(a,b,BLUE);label(a,1.96,b[1],prefix+t,INK,9)
    label(a,-1.51,mid[1]*.52+(.19 if mid[1]>0 else -.19),'1/2',RED,8)
    label(a,mid[0]-.11,mid[1]+(.2 if mid[1]>0 else -.23),prefix,RED,9)
dot(a,o,INK);label(a,-2.53,-.25,'Bắt đầu',INK,8)
done(f,'probability-tree','57-3 65-2 134-4 176-4','Mỗi đường từ gốc đến ngọn biểu diễn một kết quả của hai lần tung đồng xu. N là ngửa, S là sấp.','Cây nhị phân với bốn kết quả NN, NS, SN và SS.')

f,a=plate(xlim=(-3,3),ylim=(-1.45,2.2),equal=False)
grid(a,range(-2,3),range(-1,3));axes(a)
curve(a,lambda x:.56*(x*x-1),-2.08,2.08)
for x in (-1,1):
    dot(a,(x,0));label(a,x,-.25,str(x),RED,9)
label(a,1.76,1.73,r'$y=0.56(x^2-1)$',RED,10)
done(f,'roots','40-3','Hai nghiệm x = −1 và x = 1 là hoành độ các giao điểm với trục Ox.','Parabol cắt trục Ox tại âm một và một.')

f,a=plate(xlim=(-3.4,3.4),ylim=(-1.8,1.8),equal=False)
for center,name in [(-2.18,'Elip'),(0,'Hypebol'),(2.16,'Parabol')]:
    line(a,(center-.82,0),(center+.82,0),color=RULE,width=.8)
    line(a,(center,-.86),(center,.9),color=RULE,width=.8)
    label(a,center,-1.27,name,INK,11)
a.add_patch(Ellipse((-2.18,0),1.47,1.1,fill=False,ec=RED,lw=1.9))
t=np.linspace(-.92,.92,120)
for sg in (-1,1):a.plot(sg*.38*np.cosh(t),.49*np.sinh(t),color=RED,lw=1.8)
curve(a,lambda x:1.27*(x-2.16)**2-.4,1.43,2.89)
done(f,'conics','54-2','Ba đường conic gồm elip, hypebol và parabol.','Ba phác họa đặt cạnh nhau: elip khép kín, hypebol hai nhánh và parabol mở lên.')

f,a=plate()
patch(a,[(-2.18,-1),(1.1,-1),(2.16,-.15),(-1.13,-.15)],COOL,BLUE)
arrow(a,(-1.42,-.62),(1.46,-.62),BLUE)
dot(a,(.05,-.62),BLUE);label(a,1.78,-.56,'d',BLUE)
line(a,(-.93,-1.35),(1.03,1.34),color=RED)
dot(a,(-.93+1.96*(.73/2.69),-.62))
label(a,1.22,1.18,'Δ',RED);label(a,-1.63,-.84,'(P)',BLUE)
label(a,.69,-1.27,'d nằm trong (P)',BLUE,8)
done(f,'line-plane','86-1 86-3 91-1 91-4 169-3','Đường d nằm trong mặt phẳng (P). Đường Δ chỉ cắt (P) tại một điểm.','Một đường xanh nằm trên mặt phẳng và một đường đỏ xiên xuyên qua mặt phẳng.')

f,a=plate()
p,q,r=(-1.46,-.94),(1.21,-.94),(1.21,1.06)
patch(a,[p,q,r],SOFT,RED)
line(a,p,q,color=BLUE);line(a,q,r,color=BLUE);line(a,p,r,color=RED)
line(a,(.98,-.94),(.98,-.71),(1.21,-.71),width=1)
label(a,-1.62,-1.12,'A');label(a,1.34,-1.12,'B');label(a,1.38,1.14,'C')
label(a,-.08,-1.23,'Δx',BLUE,9);label(a,1.51,.01,'Δy',BLUE,9)
label(a,-.42,.24,r'$AB\perp BC$',RED,11)
done(f,'right-triangle','26-2 116-4 158-1','Hai phương vuông góc tạo góc 90°. Dấu vuông đặt tại đỉnh góc vuông.','Tam giác ABC vuông tại B, với hai cạnh AB và BC vuông góc.')

f,a=plate()
p,q,r,s=(-1.6,-.85),(.72,-.85),(1.63,-.3),(-.69,-.3)
top=[(x,y+1.44) for x,y in (p,q,r,s)]
patch(a,top,SOFT,RED);patch(a,[q,r,top[2],top[1]],COOL,BLUE)
for low,high in zip((p,q,r),top):line(a,low,high,color=INK)
line(a,p,q,r,color=INK);line(a,p,s,r,color=RULE,dash=True)
line(a,p,top[2],color=RED,width=2.1,dash=True)
line(a,top[0],top[2],color=BLUE,width=1.7)
label(a,-.97,.2,'Đường chéo khối',RED,8);label(a,.35,1.33,'Đường chéo mặt',BLUE,8)
done(f,'solid-diagonal','94-2 116-6','Đường chéo của mặt nằm trên một mặt. Đường chéo khối nối hai đỉnh đối diện của hình hộp.','Hình hộp có đường chéo mặt màu xanh và đường chéo khối màu đỏ nét đứt.')

f,a=plate(xlim=(-3,3),ylim=(-.82,1.62),equal=False)
d=[(-2.02,.1),(-.82,.1),(.38,.1),(1.58,.1)]
arrow(a,(-2.6,.1),(2.44,.1))
for k,p in enumerate(d):
    dot(a,p);label(a,p[0],-.25,str(2+k*3),RED,11)
for a1,b1 in zip(d,d[1:]):
    arrow(a,(a1[0]+.07,.72),(b1[0]-.07,.72),BLUE)
    label(a,(a1[0]+b1[0])/2,.96,'+3',BLUE,10)
done(f,'arithmetic','77-1','Trong cấp số cộng 2, 5, 8, 11, mỗi số hạng sau bằng số trước cộng 3.','Dãy 2, 5, 8, 11 với mũi tên cộng 3 giữa hai số liên tiếp.')

f,a=plate(xlim=(-2.9,2.9),ylim=(-.85,1.62),equal=False)
pts=[(-1.92,0),(-.72,0),(.48,0),(1.68,0)]
arrow(a,(-2.55,0),(2.35,0))
for p,t in zip(pts,('2','6','18','54')):
    dot(a,p);label(a,p[0],-.28,t,RED,11)
for a1,b1 in zip(pts,pts[1:]):
    arrow(a,(a1[0]+.06,.67),(b1[0]-.06,.67),BLUE)
    label(a,(a1[0]+b1[0])/2,.95,'×3',BLUE,10)
done(f,'geometric','80-1','Trong cấp số nhân 2, 6, 18, 54, mỗi số hạng sau bằng số trước nhân 3.','Dãy 2, 6, 18, 54 với mũi tên nhân 3 giữa hai số liên tiếp.')

f,a=plate(xlim=(-3,3),ylim=(-1.53,1.62),equal=False)
for cx,t in [(-1.52,'Biến cố B'),(1.52,'Chỉ xét trong A')]:
    label(a,cx,1.24,t,INK,10)
    patch(a,[(cx-1.03,-.85),(cx+1.03,-.85),(cx+1.03,.82),(cx-1.03,.82)],BG,INK)
a.add_patch(Ellipse((-1.54,-.02),1.32,1.08,facecolor=COOL,edgecolor=BLUE,lw=1.3));label(a,-1.53,-.02,'B',BLUE,11)
a.add_patch(Ellipse((1.52,-.02),1.58,1.34,facecolor=COOL,edgecolor=BLUE,lw=1.3));label(a,1.17,.32,'A',BLUE,9)
a.add_patch(Ellipse((1.73,-.14),.64,.54,facecolor=SOFT,edgecolor=RED,lw=1.3));label(a,1.72,-.14,r'$A\cap B$',RED,8)
done(f,'conditional','176-1','Khi biết A xảy ra, chỉ xét các kết quả trong A. Xác suất có điều kiện là P(A ∩ B)/P(A), với P(A) > 0.','Hai khung minh họa biến cố B và phần giao của A với B được đánh dấu bên trong A.')

rows=json.loads(OUT.with_name('entries.js').read_text().removeprefix('window.MATH_TERMS = ').strip().removesuffix(';'))
valid={r['id'] for r in rows}
missing=set(entries)-valid
if missing: raise ValueError(f'Unknown entry IDs: {missing}')
OUT.write_text('window.MATH_FIGURES = '+json.dumps({'figures':figures,'entries':entries},ensure_ascii=False,separators=(',',':'))+';\n')
print(f'{len(figures)} illustrations for {len(entries)} entries · {OUT.stat().st_size} bytes')
