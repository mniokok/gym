// Càlcul de contrast segons WCAG 2.2 (lluminància relativa).
function lluminancia(hex) {
  const [r, g, b] = hex.replace('#', '').match(/.{2}/g)
    .map((c) => parseInt(c, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(hex1, hex2) {
  const [clar, fosc] = [lluminancia(hex1), lluminancia(hex2)].sort((a, b) => b - a);
  return (clar + 0.05) / (fosc + 0.05);
}

module.exports = { lluminancia, contrast };
