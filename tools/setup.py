"""Fetch pinned public dependencies, check each archive and build offline assets."""
import hashlib
from pathlib import Path
import shutil
import subprocess
import sys
import tarfile
import urllib.request

tools = Path(__file__).resolve().parent
cache = tools / 'cache'
cache.mkdir(exist_ok=True)
cmu = 'https://raw.githubusercontent.com/cmusphinx/cmudict/74790861f652b15e4ac49015a90074ad62a27690/'
ort = 'https://raw.githubusercontent.com/microsoft/onnxruntime/v1.17.3/'
sources = {
    'full.onnx': ('https://huggingface.co/Xenova/wav2vec2-base-960h/resolve/a19f851b3d42865797e410752b4c570c871e4825/onnx/model.onnx',
                  'E46614273F03FF4B87923A965E417FA72004825522CB007C9C25633B8475490D'),
    'ort.tgz': ('https://registry.npmjs.org/onnxruntime-web/-/onnxruntime-web-1.17.3.tgz',
                '030E82B5F637A4246D83597A011822353B7F7DB683958C27C12F9D33643879BD'),
    'cmu.dict': (cmu+'cmudict.dict', '81917843C7F44CE2B094AC63873C2C7A4CF802040792C455BA3CA406891C3D22'),
    'cmu.txt': (cmu+'LICENSE', 'BD4CE8E44170A5F9F481310CA85C51DE3C4F851A65E679B40E603B143BD3542A'),
    'ort.txt': (ort+'LICENSE','2F07C72751AED99790B8A4869CF2311DF85A860B22DED05FA22803587A48922C'),
    'third.txt': (ort+'ThirdPartyNotices.txt','4F9E2BB7B4B407D710A68168615BBC6F70E3D7CC8BA9410FB6C65D92FA71ACCF'),
    'apache.txt': ('https://www.apache.org/licenses/LICENSE-2.0.txt','CFC7749B96F63BD31C3C42B5C471BF756814053E847C10F3EB003417BC523D30')
}

def digest(path):
    h=hashlib.sha256()
    with path.open('rb') as stream:
        for chunk in iter(lambda:stream.read(1024**2),b''):
            h.update(chunk)
    return h.hexdigest().upper()

for name,(url,expected) in sources.items():
    target=cache/name
    if target.is_file() and digest(target)==expected:
        continue
    print('Downloading',name,flush=True)
    temp=cache/(name+'.part')
    with urllib.request.urlopen(url,timeout=120) as src, temp.open('wb') as dst:
        shutil.copyfileobj(src,dst)
    if digest(temp)!=expected:
        raise RuntimeError('Unexpected SHA-256 for '+name)
    temp.replace(target)

dist=cache/'package'/'dist'
dist.mkdir(exist_ok=True,parents=True)
with tarfile.open(cache/'ort.tgz','r:gz') as archive:
    for name in ('ort.wasm.min.js','ort-wasm-simd.wasm'):
        with archive.extractfile('package/dist/'+name) as src,(dist/name).open('wb') as dst:
            shutil.copyfileobj(src,dst)
for script in ('pack.py','build.py'):
    subprocess.run([sys.executable,str(tools/script)],check=True)
print('Open index.html in Chrome or Edge.')

