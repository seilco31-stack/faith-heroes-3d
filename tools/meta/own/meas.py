import sys,glob,os,numpy as np,wave
def feat(f):
    w=wave.open(f);x=np.frombuffer(w.readframes(-1),'<i2')/32768;sr=w.getframerate();N=960;F=[]
    for i in range(0,len(x)-N*2,480):
        s=x[i:i+N*2]
        if s.std()<.02:continue
        s=s-s.mean();a=np.fft.irfft(abs(np.fft.rfft(s,8192))**2);l=slice(sr//450,sr//65);k=l.start+a[l].argmax()
        if a[k]>.5*a[0]:F.append(sr/k)
    F=np.array(F) if F else np.array([0.,0.]);r=abs(x)>.02;d=len(x)/sr
    return d,float(np.median(F)),float(12*np.log2(max(np.percentile(F,90),1)/max(np.percentile(F,10),1))),float(20*np.log10(x[r].std()+1e-9)) if r.any() else -99
if __name__=='__main__':
    for f in sorted(glob.glob(sys.argv[1])):d,f0,rg,db=feat(f);print(os.path.basename(f),'%.1fs f0 %d 폭 %.1f rms %.1f'%(d,f0,rg,db))
