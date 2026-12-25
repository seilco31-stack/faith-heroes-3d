# 장면 대본 검사: to: 로 땅을 옮긴 뒤에는 배우가 모두 사라지므로 &로 다시 세워야 한다. --fix 는 이름@자리 를 &이름,자리 로 바꾼다
import re,sys
fix='--fix' in sys.argv
for h in [a for a in sys.argv[1:] if a[0]!='-']:
    p=f'saga/{h}.js'; s=open(p).read(); i0=s.index('\n S:{'); body=s[i0:]
    P=set(re.findall(r"(\w+):\['",s[:i0]))|{'me'}
    def scene(m):
        name,txt=m[1],m[2]; L=txt.split('\n'); have=set(); prop=set(); moved=False; out=[]
        def cast(k):
            kn=k.split('='); mm=re.match(r'(\w+)\*',kn[0]); return kn[1] if len(kn)>1 else (mm[1]+'s' if mm else kn[0])
        for l in L:
            l0=l.strip()
            if l0[:1]=='&' and l0[1:2]==' ':
                for c in l0[2:].split(';'):
                    if c.strip(): have.add(cast(c.split()[0]))
                out.append(l); continue
            if l0[:1]==':':
                for c in l0[1:].split(';'):
                    if c.strip(): prop.add(c.split()[0].split('=')[-1])
                out.append(l); continue
            if l0[:1]=='#': out.append(l); continue
            T=l.split(' '); R=[]
            for t in T:
                if t.startswith('to:'): have=set(); prop=set(); moved=True
                elif t[:1]=='&' and len(t)>1: have.add(cast(t[1:].split(',')[0]))
                elif t[:1]=='+': prop.add(t[1:].split(',')[0].split('=')[-1])
                elif re.match(r'^c:\w+',t) and t[2:] not in have: print(h,name,l0[:6],'없음',t)
                elif t[:1]=='-' and len(t)>1 and t[1:].isidentifier() and t[1:] not in have|prop: print(h,name,l0[:6],'없음',t)
                else:
                    q=re.match(r'^([a-zA-Z]\w*)(>>|>|@|\^|=|%|!)(.*)$',t)
                    if q and q[1] not in have and q[1] not in prop:
                        if fix and moved and q[2]=='@' and q[1] in P and '/' not in t:
                            v=q[3].split(','); R.append('&'+','.join([q[1]]+v[:3])); have.add(q[1]); 
                            if len(v)>3 and float(v[3])!=0: R.append(t)
                            continue
                        print(h,name,l0[:6],'없음',t)
                R.append(t)
            out.append(' '.join(R))
        return f"\n  {name}:`"+'\n'.join(out)+'`'
    body=re.sub(r"\n  (\w+):`([^`]*)`",scene,body)
    if fix: open(p,'w').write(s[:i0]+body)
