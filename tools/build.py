from pathlib import Path
from base64 import b64encode
import json,re
root=Path(__file__).resolve().parent/'cache'
out=root.parent.parent
def encode(path):return b64encode((root/path).read_bytes()).decode()
def read(path):return (root/path).read_text(encoding='utf-8-sig',errors='replace')
def save(path,s):(out/path).write_text(s, encoding='utf-8')
dist='package/dist/'
script=read(dist+'ort.wasm.min.js')+'\n'+(root.parent/'worker.js').read_text(encoding='utf-8-sig')
save('assets/speech.js','window.speechWorker='+json.dumps(script)+';\nwindow.initModel=w=>w.postMessage({wasm:"'+encode(dist+'ort-wasm-simd.wasm')+'",weights:"'+encode('packed.bin')+'"});')
d={}
for line in read('cmu.dict').splitlines():
    word,phones=line.split(' ',1)
    if not re.fullmatch("[a-z']+",word):continue
    d[word]=phones.split('#')[0].strip()
save('assets/dictionary.js','window.dict=JSON.parse('+json.dumps(json.dumps(d,separators=(',',':')))+');')
save('assets/NOTICE.txt',"""Wav2Vec2 base 960h (Meta/Facebook) • ONNX conversion by Xenova
https://huggingface.co/Xenova/wav2vec2-base-960h
https://huggingface.co/facebook/wav2vec2-base-960h
Modified for this app with block-wise weight quantization and base64 packaging. Apache License 2.0.

"""+read('apache.txt')+'\n\nCMUdict (first entries, alphabetic words and apostrophes)\nhttps://github.com/cmusphinx/cmudict\n'+read('cmu.txt')+'\nONNX Runtime Web 1.17.3\n'+read('ort.txt')+'\n'+read('third.txt'))

