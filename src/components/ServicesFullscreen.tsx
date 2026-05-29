"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./ServicesFullscreen.module.css";
import { services } from "@/data/content";

export default function ServicesFullscreen() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [activePhase, setActivePhase] = useState(0); 
  const [transitioning, setTransitioning] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollLockedRef = useRef(false);
  const wheelTimeout = useRef<NodeJS.Timeout | null>(null);
  const lockCooldown = useRef(false);

  const service = services[activeIdx];

  const getPhaseText = (phase: number) => {
    switch(phase) {
      case 0: return { title: service.title, text: service.subtitle };
      case 1: return { title: "Precision Execution", text: service.description.split(" ").slice(0, 7).join(" ") + "..." };
      case 2: return { title: "Engineered Perfection", text: "Seamless integration and safety testing." };
      case 3: return { title: "Unmatched Safety", text: "Zero compromise on quality.", showCta: true };
      default: return { title: "", text: "" };
    }
  };

  const currentText = getPhaseText(activePhase);

  const goTo = useCallback((idx: number) => {
    if (transitioning) return;
    setTransitioning(true);
    setActivePhase(0); 
    
    if (sectionRef.current) {
      const top = sectionRef.current.offsetTop;
      window.scrollTo({ top, behavior: "smooth" });
    }

    setTimeout(() => {
      setActiveIdx(idx);
      setTransitioning(false);
    }, 450);
  }, [transitioning]);

  const prev = () => goTo((activeIdx - 1 + services.length) % services.length);
  const next = () => goTo((activeIdx + 1) % services.length);

  // 1. Apple-Grade Snap Alignment
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (lockCooldown.current) return;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.8 && !scrollLockedRef.current) {
          scrollLockedRef.current = true;
          setIsLocked(true);
          
          if (sectionRef.current) {
            window.scrollTo({ top: sectionRef.current.offsetTop, behavior: "smooth" });
          }
        }
      },
      { threshold: [0, 0.8, 1] }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 2. High-Performance Wheel Interceptor
  useEffect(() => {
    let wheelAccumulator = 0;

    const handleWheel = (e: WheelEvent) => {
      if (!isLocked) {
        // If at the very top and scrolling down, try to grab lock early for zero jitter
        if (window.scrollY < 10 && e.deltaY > 0 && !lockCooldown.current) {
          setIsLocked(true);
          scrollLockedRef.current = true;
        }
        return;
      }

      // Mandatory preventDefault for absolute smoothness
      e.preventDefault();

      if (wheelTimeout.current || lockCooldown.current) {
        wheelAccumulator = 0;
        return;
      }

      wheelAccumulator += e.deltaY;

      if (Math.abs(wheelAccumulator) > 35) {
        if (wheelAccumulator > 0) {
          if (activePhase < 3) {
            setActivePhase((p) => p + 1);
          } else {
            // EXIT DOWN
            setIsLocked(false);
            scrollLockedRef.current = false;
            lockCooldown.current = true;
            window.scrollBy({ top: 300, behavior: "smooth" });
            setTimeout(() => { lockCooldown.current = false; }, 1800);
          }
        } else {
          if (activePhase > 0) {
            setActivePhase((p) => p - 1);
          } else {
            // ALREADY AT TOP - just release lock and let them scroll away
            setIsLocked(false);
            scrollLockedRef.current = false;
            lockCooldown.current = true;
            window.scrollBy({ top: -10, behavior: "smooth" });
            setTimeout(() => { lockCooldown.current = false; }, 1000);
          }
        }

        wheelAccumulator = 0;
        wheelTimeout.current = setTimeout(() => { wheelTimeout.current = null; }, 850);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      (window as any)._h_touchStart = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isLocked || lockCooldown.current) return;
      e.preventDefault();

      const touchY = e.touches[0].clientY;
      const deltaY = ((window as any)._h_touchStart || touchY) - touchY;

      if (wheelTimeout.current || Math.abs(deltaY) < 35) return;

      if (deltaY > 0) {
        if (activePhase < 3) setActivePhase(p => p + 1);
        else {
          setIsLocked(false);
          scrollLockedRef.current = false;
          lockCooldown.current = true;
          window.scrollBy({ top: 300, behavior: "smooth" });
          setTimeout(() => { lockCooldown.current = false; }, 1800);
        }
      } else {
        if (activePhase > 0) setActivePhase(p => p - 1);
        else {
          setIsLocked(false);
          scrollLockedRef.current = false;
          lockCooldown.current = true;
          window.scrollBy({ top: -10, behavior: "smooth" });
          setTimeout(() => { lockCooldown.current = false; }, 1500);
        }
      }

      (window as any)._h_touchStart = touchY;
      wheelTimeout.current = setTimeout(() => { wheelTimeout.current = null; }, 850);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [isLocked, activePhase]);

  // 3. Navbar Listener
  useEffect(() => {
    const handleDisengage = () => {
      setIsLocked(false);
      scrollLockedRef.current = false;
      lockCooldown.current = true;
      setActivePhase(0);
      setTimeout(() => { lockCooldown.current = false; }, 3000);
    };
    window.addEventListener("disengage-scroll-lock", handleDisengage);
    return () => window.removeEventListener("disengage-scroll-lock", handleDisengage);
  }, []);

  const targetFrame = activePhase === 0 ? 0 :
                      activePhase === 1 ? Math.floor(service.frameCount * 0.33) : 
                      activePhase === 2 ? Math.floor(service.frameCount * 0.66) :
                      service.frameCount - 1;

  return (
    <section ref={sectionRef} id="hero" className={styles.section}>
      <div className={styles.uiSticky}>
        <div className={styles.overlay}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeIdx}-${activePhase}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className={styles.phaseTitle}>{currentText.title}</h2>
              <p className={styles.phaseText}>{currentText.text}</p>
              {currentText.showCta && (
                <motion.a href="#contact" className={styles.cta} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Get a Quote <span>→</span>
                </motion.a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.dots}>
          {services.map((_, i) => (
            <button key={i} className={`${styles.dot} ${i === activeIdx ? styles.dotActive : ""}`} onClick={() => goTo(i)} />
          ))}
        </div>

        <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prev}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
        </button>

        <motion.div className={styles.scrollCue} animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <span className={styles.scrollCueText}>{activePhase === 3 ? "Scroll to continue" : "Scroll to play"}</span>
          <div className={styles.scrollCueLine} />
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={activeIdx} className={styles.slideWrapper} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <FullscreenScroll imagePath={service.imagePath} frameCount={service.frameCount} ext={service.ext ?? "jpg"} targetFrame={targetFrame} />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function FullscreenScroll({ imagePath, frameCount, ext, targetFrame }: any) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentRef = useRef(0);
  const rafRef = useRef<number>(0);

  const draw = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const idx = Math.max(0, Math.min(frameCount - 1, Math.round(frameIdx)));
    const img = framesRef.current[idx];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw, dh, ox, oy;
    if (ir > cr) { dh = canvas.height; dw = dh * ir; ox = (canvas.width - dw) / 2; oy = 0; }
    else { dw = canvas.width; dh = dw / ir; ox = 0; oy = (canvas.height - dh) / 2; }

    ctx.drawImage(img, ox, oy, dw, dh);
  }, [frameCount]);

  useEffect(() => {
    const loop = () => {
      const diff = targetFrame - currentRef.current;
      if (Math.abs(diff) > 0.1) {
        currentRef.current += diff * 0.08; // Silky ease
        draw(currentRef.current);
      } else if (currentRef.current !== targetFrame) {
        currentRef.current = targetFrame;
        draw(currentRef.current);
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [targetFrame, draw]);

  useEffect(() => {
    framesRef.current = [];
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `${imagePath}/ezgif-frame-${String(i).padStart(3, "0")}.${ext}`;
      if (i === 1) img.onload = () => draw(0);
      framesRef.current.push(img);
    }
  }, [imagePath, frameCount, ext, draw]);

  return <canvas ref={canvasRef} className={styles.canvas} />;
}
