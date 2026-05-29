"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollSequence.module.css";

interface ScrollSequenceProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  frameCount: number;
  imagePath: string;
  ext?: string;
  index: number;
}

export default function ScrollSequence({
  id,
  title,
  subtitle,
  description,
  features,
  frameCount,
  imagePath,
  ext = "png",
  index,
}: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const framesRef    = useRef<HTMLImageElement[]>([]);
  const currentRef   = useRef(0);
  const rafRef       = useRef<number>(0);

  const pad = (n: number) => String(n).padStart(3, "0");

  // ── Draw one frame, cover-fit, full DPR sharpness ─────────────────────
  const draw = (frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const idx = Math.max(0, Math.min(frameCount - 1, Math.round(frameIdx)));
    const img = framesRef.current[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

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

  // ── Continuous rAF loop — 60fps scroll tracking ─────────────────────────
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
          currentRef.current = Math.abs(diff) > 0.05 ? curr + diff * 0.18 : target;
          draw(currentRef.current);
        }
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount]);

  // ── Preload all frames ───────────────────────────────────────────────────
  useEffect(() => {
    const imgs: HTMLImageElement[] = [];
    framesRef.current = imgs;
    for (let i = 1; i <= frameCount; i++) {
      const img  = new Image();
      img.src    = `${imagePath}/ezgif-frame-${pad(i)}.${ext}`;
      img.onload = () => { if (i === 1) draw(0); };
      imgs.push(img);
    }
    return () => { framesRef.current = []; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagePath, frameCount, ext]);

  // ── ResizeObserver ───────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(() => draw(currentRef.current));
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isEven = index % 2 === 0;
  // 20px per frame keeps the speed identical across all clips
  const totalHeight = frameCount * 20;

  return (
    <div
      className={styles.section}
      id={id}
      ref={containerRef}
      style={{ height: `${totalHeight}px` }}
    >
      <div className={styles.sticky}>

        {/* ── Canvas side ── */}
        <div className={`${styles.canvasWrap} ${isEven ? styles.left : styles.right}`}>
          <canvas ref={canvasRef} className={styles.canvas} />
          <div className={styles.canvasOverlay} />
          {/* Counter badge */}
          <div className={styles.frameCounter}>
            <span className={styles.frameNum}>{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.frameSlash}>/</span>
            <span>05</span>
          </div>
        </div>

        {/* ── Text panel ── */}
        <div className={`${styles.textPanel} ${isEven ? styles.textRight : styles.textLeft}`}>
          <div className={styles.textInner}>
            <span className="overline">{`Service 0${index + 1}`}</span>
            <div className="gold-line" />
            <h2 className={`heading-lg ${styles.title}`}>{title}</h2>
            <p className={styles.subtitle}>{subtitle}</p>
            <p className={`body-lg ${styles.desc}`}>{description}</p>

            <ul className={styles.features}>
              {features.map((f) => (
                <li key={f} className={styles.feature}>
                  <span className={styles.featureIcon}>◆</span>
                  {f}
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn-primary" style={{ marginTop: "36px" }}>
              Get a Quote
              <span>→</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
