# 제미나이 묶음(Batch) 도우미. 키는 환경의 Network secret이 넣어 줌.
import json,urllib.request,urllib.error,sys,time
API='https://generativelanguage.googleapis.com/'
def call(path,body=None,method=None,headers=None,raw=False,timeout=300):
    h={'Content-Type':'application/json'};h.update(headers or {})
    d=body if isinstance(body,(bytes,type(None))) else json.dumps(body).encode()
    q=urllib.request.Request(API+path,data=d,headers=h,method=method)
    try:r=urllib.request.urlopen(q,timeout=timeout)
    except urllib.error.HTTPError as e:raise RuntimeError(f'{e.code} {e.read().decode()[:600]}')
    return r if raw else json.load(r)
def req(text,voice,style):
    p={'text':text}
    if style:p['speech_metadata']={'style':style}
    return {'contents':[{'role':'user','parts':[p]}],'generationConfig':{'responseModalities':['AUDIO'],'speechConfig':{'voiceConfig':{'prebuiltVoiceConfig':{'voiceName':voice}}}}}
def upload(path,name):
    b=open(path,'rb').read()
    r=call('upload/v1beta/files',{'file':{'display_name':name}},headers={'X-Goog-Upload-Protocol':'resumable','X-Goog-Upload-Command':'start','X-Goog-Upload-Header-Content-Length':str(len(b)),'X-Goog-Upload-Header-Content-Type':'application/jsonl'},raw=True)
    u=r.headers['x-goog-upload-url']
    q=urllib.request.Request(u,data=b,headers={'Content-Length':str(len(b)),'X-Goog-Upload-Offset':'0','X-Goog-Upload-Command':'upload, finalize'})
    return json.load(urllib.request.urlopen(q,timeout=600))['file']['name']
def create(model,fname,name):
    return call(f'v1beta/models/{model}:batchGenerateContent',{'batch':{'display_name':name,'input_config':{'file_name':fname}}})
def status(n):return call('v1beta/'+n)
if __name__=='__main__':
    if sys.argv[1]=='st':
        for n in sys.argv[2:]:
            s=status(n);m=s.get('metadata',s);print(n,m.get('state'),m.get('batchStats'),str(s.get('error',''))[:300],json.dumps(s.get('response',{}))[:300])
    if sys.argv[1]=='ls':
        r=call('v1beta/batches?pageSize=100')
        for o in r.get('operations',[]):m=o.get('metadata',{});print(o['name'],m.get('displayName'),m.get('state'),m.get('batchStats'),m.get('createTime'))
