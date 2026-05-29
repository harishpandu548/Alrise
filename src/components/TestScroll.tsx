"use client";

import { useEffect, useRef } from "react";
import styles from "./TestScroll.module.css";

interface TestScrollProps {
  imagePath: string;
  frameCount: number;
  ext?: string;
  // px per frame — controls how fast the animation plays relative to scroll.
  // 20px/frame → 240 frames = 4800px total scroll for one clip.
  pxPerFrame?: number;
}

export default function TestScroll({
  imagePath,
  frameCount,
  ext = "jpg",
  pxPerFrame = 20,
}: TestScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const framesRef    = useRef<HTMLImageElement[]>([]);
  const currentRef   = useRef(0); // fractional current frame
  const rafRef       = useRef<number>(0);

  const pad = (n: number) => String(n).padStart(3, "0");

  // ── Draw a frame to the canvas ───────────────────────────────────────────
  const draw = (frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Use offscreen context with alpha: false for performance
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const idx = Math.max(0, Math.min(frameCount - 1, Math.round(frameIdx)));
    const img = framesRef.current[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Sync backing store to physical pixels (avoids blur on HiDPI screens)
    const dpr = window.devicePixelRatio || 1;
    const cw  = canvas.clientWidth;
    const ch  = canvas.clientHeight;
    if (!cw || !ch) return;

    const pw = Math.round(cw * dpr);
    const ph = Math.round(ch * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width  = pw;
      canvas.height = ph;
    }

    // Cover-fit — no letterboxing, no unused black bars
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw: number, dh: number, ox: number, oy: number;
    if (ir > cr) {
      dh = ph; dw = dh * ir; ox = (pw - dw) / 2; oy = 0;
    } else {
      dw = pw; dh = dw / ir; ox = 0; oy = (ph - dh) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, pw, ph);
    ctx.drawImage(img, ox, oy, dw, dh);
  };

  // ── Continuous rAF loop ── reads scroll every frame at 60fps ─────────────
  // This is the most reliable approach — no scroll events, no missed updates.
  useEffect(() => {
    const loop = () => {
      const container = containerRef.current;
      if (container) {
        const rect       = container.getBoundingClientRect();
        const scrollable = container.offsetHeight - window.innerHeight;

        if (scrollable > 0) {
          const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
          const target   = progress * (frameCount - 1);
          const curr     = currentRef.current;
          const diff     = target - curr;

          // Lerp: larger factor = snappier. 0.18 feels cinematic.
          if (Math.abs(diff) > 0.05) {
            currentRef.current = curr + diff * 0.18;
          } else {
            currentRef.current = target;
          }

          draw(currentRef.current);
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount]);

  // ── Preload all frames upfront ───────────────────────────────────────────
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    framesRef.current = imgs;

    for (let i = 1; i <= frameCount; i++) {
      const img  = new Image();
      img.src    = `${imagePath}/ezgif-frame-${pad(i)}.${ext}`;
      img.onload = () => {
        if (i === 1) draw(0); // show first frame the moment it's ready
      };
      imgs.push(img);
    }

    return () => { framesRef.current = []; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePath, frameCount, ext]);

  // ── ResizeObserver — redraw when canvas is resized ──────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => draw(currentRef.current));
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalHeight = frameCount * pxPerFrame;

  return (
    <div
      ref={containerRef}
      className={styles.container}
      style={{ height: `${totalHeight}px` }}
    >
      <div className={styles.sticky}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
    </div>
  );
}
