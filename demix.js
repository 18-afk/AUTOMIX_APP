// Quitar voz con IA (HTDemucs v4 de Meta, exportado a ONNX por demucs-js, MIT).
// Corre 100% en el navegador con ONNX Runtime Web (WebGPU si hay, si no WebAssembly).
// Devuelve la pista instrumental = batería + bajo + otros (todo menos "vocals").
import * as ort from './ort.webgpu.bundle.min.mjs';
import { spec, magnitude, ispec } from './demucs-dsp.js';

const SR = 44100, SEGMENT = Math.floor(7.8 * SR), OVERLAP = 0.25;
let session = null, provider = '';

export async function load(modelBytes, wasmBytes, log = () => {}) {
  if (session) return provider;
  ort.env.wasm.wasmBinary = wasmBytes;
  ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1;
  const tries = navigator.gpu && !self.FORCE_WASM ? [['webgpu'], ['wasm']] : [['wasm']];
  let lastErr;
  for (const eps of tries) {
    try {
      log('Preparando motor ' + eps[0] + '…');
      session = await ort.InferenceSession.create(modelBytes, { executionProviders: eps, graphOptimizationLevel: 'all' });
      provider = eps[0];
      return provider;
    } catch (e) { lastErr = e; console.warn('ORT', eps, e); }
  }
  throw lastErr;
}

function chunk(data, len, offset, target) {
  // [2, len] -> [1, 2, target] centrado en offset, con ceros fuera (igual que TensorChunk.padded)
  const length = Math.min(len - offset, SEGMENT);
  const delta = target - length, start = offset - Math.floor(delta / 2);
  const out = new Float32Array(2 * target);
  for (let c = 0; c < 2; c++) {
    const s0 = Math.max(0, start), s1 = Math.min(len, start + target);
    out.set(data[c].subarray(s0, s1), c * target + (s0 - start));
  }
  return { out, length };
}

async function inferChunk(mix, valid) {
  const z = spec({ data: mix, shape: [1, 2, valid] });
  const mag = magnitude(z);
  const names = session.inputNames;
  const res = await session.run({
    [names[0]]: new ort.Tensor('float32', mix, [1, 2, valid]),
    [names[1]]: new ort.Tensor('float32', mag.data, mag.shape),
  });
  const outX = res[session.outputNames[0]], outXt = res[session.outputNames[1]];
  // outX: [1, 4, 4, Fr, T] (fuente, re/im por canal)  ->  solo fuentes 0..2, sumadas en el dominio de frecuencia
  const [, S, C, Fr, T] = outX.dims, plane = Fr * T, half = C / 2;
  const re = new Float32Array(half * plane), im = new Float32Array(half * plane);
  const X = outX.data;
  for (let s = 0; s < 3; s++) for (let c = 0; c < half; c++) {
    const r0 = ((s * C) + c * 2) * plane, i0 = r0 + plane, o = c * plane;
    for (let k = 0; k < plane; k++) { re[o + k] += X[r0 + k]; im[o + k] += X[i0 + k]; }
  }
  const tf = ispec({ real: { data: re, shape: [1, 1, half, Fr, T] }, imag: { data: im, shape: [1, 1, half, Fr, T] } }, valid);
  // rama temporal: outXt [1, 4, 2, valid]
  const Xt = outXt.data, L = outXt.dims[3];
  const inst = new Float32Array(2 * valid);
  for (let c = 0; c < 2; c++) for (let t = 0; t < valid; t++) {
    let v = tf.data[c * valid + t];
    for (let s = 0; s < 3; s++) v += Xt[(s * 2 + c) * L + t];
    inst[c * valid + t] = v;
  }
  return inst;
}

export async function separate(left, right, onProgress = () => {}, signal) {
  const len = left.length;
  // normalización como demucs/separate.py
  let mean = 0; for (let i = 0; i < len; i++) mean += (left[i] + right[i]) * 0.5; mean /= len;
  let v = 0; for (let i = 0; i < len; i++) { const d = (left[i] + right[i]) * 0.5 - mean; v += d * d; }
  const std = Math.sqrt(v / len) || 1;
  const data = [new Float32Array(len), new Float32Array(len)];
  for (let i = 0; i < len; i++) { data[0][i] = (left[i] - mean) / std; data[1][i] = (right[i] - mean) / std; }

  const out = [new Float32Array(len), new Float32Array(len)], wsum = new Float32Array(len);
  const stride = Math.floor((1 - OVERLAP) * SEGMENT);
  const weight = new Float32Array(SEGMENT);
  const h = Math.floor(SEGMENT / 2) + 1;
  for (let i = 0; i < SEGMENT; i++) weight[i] = (i < h ? i + 1 : SEGMENT - i) / h;
  const total = Math.ceil(len / stride);
  let n = 0;
  for (let offset = 0; offset < len; offset += stride) {
    if (signal?.aborted) throw new DOMException('cancelado', 'AbortError');
    const { out: mix, length } = chunk(data, len, offset, SEGMENT);
    const inst = await inferChunk(mix, SEGMENT);
    // recorte central al largo real del pedazo
    const st = Math.floor((SEGMENT - length) / 2);
    for (let c = 0; c < 2; c++) { const o = out[c], src = c * SEGMENT + st;
      for (let t = 0; t < length; t++) o[offset + t] += weight[t] * inst[src + t]; }
    for (let t = 0; t < length; t++) wsum[offset + t] += weight[t];
    onProgress(++n / total);
    await new Promise(r => setTimeout(r, 0));
  }
  for (let c = 0; c < 2; c++) { const o = out[c]; for (let i = 0; i < len; i++) o[i] = o[i] / (wsum[i] || 1) * std + mean; }
  return { left: out[0], right: out[1], provider };
}
