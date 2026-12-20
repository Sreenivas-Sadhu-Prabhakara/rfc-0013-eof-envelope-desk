export const FIELDS = Object.freeze([
  Object.freeze({name: 'Leader', bits: 32}),
  Object.freeze({name: 'Marking', bits: 32}),
  Object.freeze({name: 'Checksum', bits: 16}),
]);

function whole(value, min, max, name) {
  if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(name + ' must be a whole number from ' + min + ' to ' + max + '.');
}

export function estimateEnvelope({files = 1, mode = 'unknown', padding = 0, wordBits = 36} = {}) {
  whole(files, 1, 1000000, 'File count');
  if (!['unknown', 'manual', 'alignment'].includes(mode)) throw new RangeError('Choose unknown, manual or alignment padding.');
  const knownBits = FIELDS.reduce((sum, field) => sum + field.bits, 0);
  let paddingBits = null;
  if (mode === 'manual') { whole(padding, 0, 1000000, 'Padding bits'); paddingBits = padding; }
  if (mode === 'alignment') { whole(wordBits, 1, 256, 'Word width'); paddingBits = (wordBits - knownBits % wordBits) % wordBits; }
  const envelopeBits = paddingBits === null ? null : knownBits + paddingBits;
  const totalBits = envelopeBits === null ? null : envelopeBits * files;
  return {files, mode, knownBits, knownTotalBits: knownBits * files, paddingBits, envelopeBits, totalBits,
    byteEquivalent: totalBits === null ? null : totalBits / 8,
    status: mode === 'unknown' ? '80 bits are known per EOF; complete size is unknown because padding is unspecified.'
      : 'Under your ' + (mode === 'manual' ? 'manual-padding' : 'whole-envelope alignment') + ' assumption: ' + envelopeBits + ' bits per EOF. This padding rule is not specified by RFC 13.'};
}
