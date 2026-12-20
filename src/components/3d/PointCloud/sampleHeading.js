// Rasterize the real heading with its measured line breaks and font.
export function sampleHeading(heading) {
  const rect = heading.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;

  const scale = Math.min(1, 1100 / rect.width, 410 / rect.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(rect.width * scale) + 4;
  canvas.height = Math.ceil(rect.height * scale) + 4;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.scale(scale, scale);
  context.textBaseline = "alphabetic";
  context.fillStyle = "#fff";

  const range = document.createRange();
  const nodes = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);

  while (nodes.nextNode()) {
    const node = nodes.currentNode;
    const wrapper = node.parentElement;
    const font = getComputedStyle(wrapper);
    context.font = [font.fontStyle, font.fontWeight, font.fontSize, font.fontFamily].join(" ");
    if ("letterSpacing" in context) context.letterSpacing = font.letterSpacing === "normal" ? "0px" : font.letterSpacing;

    const movingWord = wrapper.closest(".word-inner");
    const transform = movingWord && (movingWord === wrapper ? font : getComputedStyle(movingWord)).transform;
    const shift = transform && transform !== "none" ? new DOMMatrixReadOnly(transform).m42 : 0;

    for (const match of node.textContent.matchAll(/\S+/g)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const word = range.getBoundingClientRect();
      if (word.width < 1) continue;
      const metrics = context.measureText(match[0]);
      const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
      const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
      const baseline = word.top - rect.top - shift + (word.height + ascent - descent) / 2;
      context.fillText(match[0], word.left - rect.left + 1, baseline);
    }
  }

  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  const sample = [];
  const row = canvas.width * 4;
  for (let y = 1; y < canvas.height - 1; y += 1) {
    for (let x = 1; x < canvas.width - 1; x += 1) {
      const alpha = y * row + x * 4 + 3;
      if (pixels[alpha] > 136 && ((x + y) % 3 === 0 ||
        pixels[alpha - 4] < 136 || pixels[alpha + 4] < 136 ||
        pixels[alpha - row] < 136 || pixels[alpha + row] < 136
      )) {
        sample.push(x / scale, y / scale);
      }
    }
  }

  return sample.length ? new Float32Array(sample) : null;
}
