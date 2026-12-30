const alphabet = "    |ETAONIHSRDLUMWCFGYPBVK'XJQZ";
function unpack(s) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s);
  const bytes = new Uint8Array((s.length / 4) * 3);
  let p = 0;
  for (let i = 0; i < s.length; i += 1048576) {
    const str = atob(s.slice(i, i + 1048576));
    for (let j = 0; j < str.length; j++) bytes[p++] = str.charCodeAt(j);
  }
  return bytes.subarray(0, p);
}
function restore(packed) {
  const reader = new DataView(packed.buffer, packed.byteOffset, packed.length);
  const bytes = new Uint8Array(reader.getUint32(0, true)),
    n = reader.getUint32(4, true);
  let pos = 8,
    off = 0;
  for (let i = 0; i < n; i++) {
    const a = reader.getUint32(pos, true),
      b = reader.getUint32(pos + 4, true);
    pos += 8;
    bytes.set(packed.subarray(pos, pos + a - off), off);
    pos += a - off;
    const floats = new Float32Array((b - a) / 4),
      s = pos;
    pos += floats.length / 16;
    for (let j = 0; j < floats.length; j += 64) {
      const scale = reader.getFloat32(s + j / 16, true);
      for (let k = 0; k < 64; k++) floats[j + k] = reader.getInt8(pos++) * scale;
    }
    bytes.set(new Uint8Array(floats.buffer), a);
    off = b;
  }
  bytes.set(packed.subarray(pos), off);
  return bytes;
}
let model;
async function load({ wasm, weights }) {
  const path = URL.createObjectURL(new Blob([unpack(wasm)], { type: 'application/wasm' }));
  ort.env.wasm.numThreads = 1;
  ort.env.wasm.simd = true;
  ort.env.wasm.wasmPaths = { 'ort-wasm-simd.wasm': path };
  model = await ort.InferenceSession.create(restore(unpack(weights)), {
    executionProviders: ['wasm'],
    graphOptimizationLevel: 'all',
  });
  URL.revokeObjectURL(path);
  postMessage({ ready: true });
}
async function transcribe(x) {
  const rate = 16000,
    step = 320,
    limit = rate * 12,
    overlap = rate * 1.2;
  let prev = 0,
    words = [],
    word = null;
  for (let pos = 0; pos < x.length; pos += limit) {
    const start = Math.max(0, pos - overlap),
      end = Math.min(x.length, pos + limit + overlap);
    const samples = x.slice(start, end);
    let sum = 0,
      ss = 0;
    for (const s of samples) {
      sum += s;
      ss += s * s;
    }
    const mean = sum / samples.length,
      dev = Math.sqrt(ss / samples.length - mean * mean + 1e-7);
    for (let i = 0; i < samples.length; i++) samples[i] = (samples[i] - mean) / dev;
    const inputs = { input_values: new ort.Tensor('float32', samples, [1, samples.length]) };
    if (model.inputNames.includes('attention_mask'))
      inputs.attention_mask = new ort.Tensor('int64', new BigInt64Array(samples.length).fill(1n), [
        1,
        samples.length,
      ]);
    const res = await model.run(inputs);
    const { data, dims } = res[model.outputNames[0]];
    const n = dims[2];
    for (let t = 0; t < dims[1]; t++) {
      const index = start + t * step;
      if (index < pos || index >= pos + limit) continue;
      let k = 0;
      for (let i = 1; i < n; i++) if (data[t * n + i] > data[t * n + k]) k = i;
      const last = prev;
      prev = k;
      if (k < 4 || k === last) continue;
      const time = index / rate;
      if (k === 4) {
        word = null;
        continue;
      }
      if (!word || time - word.end > 0.65) {
        word = { text: '', start: time, end: time };
        words.push(word);
      }
      word.text += alphabet[k].toLowerCase();
      word.end = time + 0.04;
    }
    postMessage({ progress: Math.min(1, (pos + limit) / x.length) });
  }
  postMessage({ words: words.filter((w) => /[a-z]/.test(w.text)) });
}
self.onmessage = async ({ data }) => {
  try {
    if (data.weights) await load(data);
    else await transcribe(data.samples);
  } catch (error) {
    postMessage({ error: String(error) });
  }
};
