function stringsToUpperBuffer(items) {
  const joined = (items || []).map((s) => String(s).trim().toUpperCase()).join("|");
  return Buffer.from(joined, "utf8");
}

function bufferToArray(buf) {
  return buf.toString("utf8").split("|").filter(Boolean);
}

module.exports = { stringsToUpperBuffer, bufferToArray };
