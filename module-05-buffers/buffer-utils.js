function concatBuffers(chunks) {
  return Buffer.concat(chunks.map((c) => (Buffer.isBuffer(c) ? c : Buffer.from(String(c)))));
}

function sliceUtf8(buf, start, end) {
  return buf.subarray(start, end).toString("utf8");
}

function xorEncode(buf, keyByte = 0x2a) {
  const out = Buffer.alloc(buf.length);
  for (let i = 0; i < buf.length; i += 1) {
    out[i] = buf[i] ^ keyByte;
  }
  return out;
}

module.exports = { concatBuffers, sliceUtf8, xorEncode };
