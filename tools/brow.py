"""brow.py : 진짜 사람 사진에서 눈썹 결만 떠서 game/img/brow.webp(한 장에 8가지, 투명)로 모은다. 칸 = 가로 x 0~7cm, 세로 y 172.5~168.5cm(얼굴 좌표)
  눈썹은 얼굴 그림에 칠하지 않고 얼굴에 얹는 얇은 판(brow)에 이 그림을 입힌다 → 게임에서 모양·높이·색을 바꿀 수 있다"""
import sys; sys.argv=[sys.argv[0]]; exec(open('/root/g3d/mk/real.py').read().split('if __name__')[0])
from scipy.interpolate import griddata
SRC=['Male_Adult_08','Male_Adult_01','Business_Male_05','Male_Adult_13','Male_Adult_20','Sports_Male_02','Medical_Female_02','Female_Adult_07']; W,H=512,292; TGT=dict(zip(SRC,[.74,.70,.80,.62,.84,.68,.66,.70]))
def cell(k):
    c={**D0,'src':k}; P,U=soup(k,'_head'); P=P*canon(c)['kk']+canon(c)['sh']; S=2048; A=np.asarray(Image.open(G+'rb/tex/%s_head_color.png'%k).convert('RGB')).astype(np.float32)/255; pm=bake(P,U,S); q=look(np.nan_to_num(pm,nan=-999),c); best=None
    for side in(1,-1):
        m=(q[...,2]>4)&(q[...,0]*side>-.8)&(q[...,0]*side<8)&(q[...,1]>167.5)&(q[...,1]<175); vv,uu=np.mgrid[0:S,0:S]/S; m&=vv<.45; m[::2]=False; X,Y=np.meshgrid((np.arange(W)+.5)/W*7,172.5-(np.arange(H)+.5)/H*4); a=griddata(np.c_[q[m][:,0]*side,q[m][:,1]],A.mean(-1)[m],(X,Y),fill_value=np.nan); a=np.where(np.isnan(a),np.nanmedian(a),a).astype(np.float32)
        bg=cv2.GaussianBlur(cv2.morphologyEx(cv2.GaussianBlur(a,(0,0),2),cv2.MORPH_CLOSE,np.ones((111,61),np.uint8)),(0,0),16); al=np.clip((bg-a)/bg/.50-.17,0,1.1); s=cv2.GaussianBlur(al,(0,0),9); yy=Y[:,0]; ok=(yy>169.55)&(yy<171.9); col=np.arange(W)*7/W; r=np.array([yy[ok][np.argmax(s[ok][:,i])] for i in range(W)]); w_=np.array([s[ok][:,i].max() for i in range(W)])*((col>1.2)&(col<5.4)); pf=np.polyfit(col,r,2,w=w_+1e-4); mid=np.polyval(pf,np.clip(col,.6,6.2)); hw=np.interp(col,[0,1,2,4,5.5,6.6,7],[.6,.66,.66,.56,.44,.34,.3])
        al=al*np.clip((hw+.22-np.abs(Y-mid))/.25,0,1)*np.clip((col-.55)/.35,0,1)*np.clip((6.3-col)/.5,0,1); al=np.clip(al,0,1); sc=al.sum()
        if best is None or sc>best[0]: best=(sc,al,mid)
    al,mid=best[1],best[2]; X=(np.arange(W)+.5)/W*7; al=al*np.clip((5.95-X)/.4,0,1); n,lb,st,_=cv2.connectedComponentsWithStats((cv2.GaussianBlur(al,(0,0),6)>.05).astype('u1')); al=al*(lb==1+np.argmax(st[1:,4]))
    b=cv2.GaussianBlur(al,(0,0),7); core=b>b.max()*.45; g=TGT[k]/al[core].mean(); al=np.clip(al*g,0,1); return np.clip(np.maximum(al,cv2.GaussianBlur(al,(0,0),5)*.62),0,.97)   # 성긴 눈썹도 멀리서 보이게 짙기를 맞추고 결 사이를 엷게 메운다
if __name__=='__main__':
    L=[cell(k) for k in SRC]; al=np.concatenate([np.concatenate(L[:4],1),np.concatenate(L[4:],1)],0); o=np.full((*al.shape,4),255,np.uint8); o[...,3]=(al*255).astype('u1'); Image.fromarray(o).save(G+'game/img/brow.webp',quality=85,method=6,exact=True); Image.fromarray(255-(al*230).astype('u1')).save('/tmp/s.jpg'); print(os.path.getsize(G+'game/img/brow.webp'))
