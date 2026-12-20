import { useEffect } from "react";
import { MARK_TEXT } from "../styles/designTokens";

const SIZE = 128;

export default function useThemedFavicon(mode) {
  useEffect(() => {
    let cancelled = false;

    const draw = () => {
      if (cancelled) return;
      const mark = document.querySelector(".navbar-logo-mark");
      if (!mark) return;
      const style = getComputedStyle(mark);
      const ink = style.getPropertyValue("--color-accent").trim();
      const paper = style.getPropertyValue("--color-background").trim();
      if (!ink || !paper) return;
      const radius = parseFloat(style.getPropertyValue("--radius-control")) / parseFloat(style.getPropertyValue("--control-height"));
      const fontSize = parseFloat(style.fontSize);
      const stroke = parseFloat(style.webkitTextStrokeWidth) / fontSize;
      const tracking = parseFloat(style.letterSpacing) / fontSize;
      const canvas = document.createElement("canvas");
      canvas.width = SIZE;
      canvas.height = SIZE;
      const context = canvas.getContext("2d");
      if (!context) return;

      context.beginPath();
      context.roundRect(0, 0, SIZE, SIZE, SIZE * radius);
      context.fillStyle = paper;
      context.fill();

      const setFont = (size) => {
        context.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
        if ("letterSpacing" in context) context.letterSpacing = `${tracking * size}px`;
      };
      const sampleSize = SIZE / 2;
      setFont(sampleSize);
      const sample = context.measureText(MARK_TEXT);
      const size = sampleSize * SIZE * .88 /
        (sample.actualBoundingBoxLeft + sample.actualBoundingBoxRight + sampleSize * stroke);
      setFont(size);
      const bounds = context.measureText(MARK_TEXT);
      const x = (SIZE + bounds.actualBoundingBoxLeft - bounds.actualBoundingBoxRight) / 2;
      const y = (SIZE + bounds.actualBoundingBoxAscent - bounds.actualBoundingBoxDescent) / 2;
      context.fillStyle = ink;
      context.strokeStyle = ink;
      context.lineWidth = size * stroke;
      context.lineJoin = "round";
      context.strokeText(MARK_TEXT, x, y);
      context.fillText(MARK_TEXT, x, y);

      const link = document.querySelector('link[rel~="icon"]');
      if (link) {
        link.type = "image/png";
        link.href = canvas.toDataURL("image/png");
      }
    };

    const frame = requestAnimationFrame(draw);
    document.fonts?.ready.then(draw);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [mode]);
}
