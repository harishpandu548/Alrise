"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { services } from "@/data/services";
import styles from "./HeroScrollytelling.module.css";
import NextImage from "next/image";

interface HeroProps {
  onLoaded?: () => void;
}

export default function HeroScrollytelling({ onLoaded }: HeroProps) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [step, setStep] = useState(0); // 0 (start), 1, 2, 3
  const [firstLoaded, setFirstLoaded] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [isReseting, setIsReseting] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const lockedRef = useRef(true);
  const cooldownRef = useRef(false);

  const fv0 = useMotionValue(0);
  const fv1 = useMotionValue(0);
  const fv2 = useMotionValue(0);
  const fv3 = useMotionValue(0);
  const fv4 = useMotionValue(0);
  const frameVals = useMemo(() => [fv0, fv1, fv2, fv3, fv4], [fv0, fv1, fv2, fv3, fv4]);

  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  // Array of arrays for preloaded images
  const totalFrames = services.reduce((acc, svc) => acc + svc.frameCount, 0);
  const allImages = useRef<(HTMLImageElement | null)[][]>(
    services.map(svc => new Array(svc.frameCount).fill(null))
  );

  const paintImage = useCallback((ctx: CanvasRenderingContext2D, img: HTMLImageElement | null) => {
    if (!img?.complete || !img.naturalWidth) return;
    const W = ctx.canvas.width / (window.devicePixelRatio || 1);
    const H = ctx.canvas.height / (window.devicePixelRatio || 1);
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = W / H;
    let dw: number, dh: number, ox: number, oy: number;
    if (ir > cr) {
      dh = H; dw = dh * ir; ox = (W - dw) / 2; oy = 0;
    } else {
      dw = W; dh = dw / ir; ox = 0; oy = (H - dh) / 2;
    }
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(img, ox, oy, dw, dh);
  }, []);

  // Initialization and Preload
  useEffect(() => {
    const dpr = window.devicePixelRatio || 1;
    canvasRefs.current.forEach(canvas => {
      if (canvas) {
        canvas.width = canvas.offsetWidth * dpr;
        canvas.height = canvas.offsetHeight * dpr;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (ctx) ctx.scale(dpr, dpr);
      }
    });

    let cancelled = false;
    let loaded = 0;

    services.forEach((svc, si) => {
      let svcLoaded = 0;
      for (let f = 1; f <= svc.frameCount; f++) {
        const fi = f - 1;
        const img = new Image();
        img.decoding = "async";
        img.src = `${svc.imagePath}/ezgif-frame-${String(f).padStart(3, "0")}.${svc.ext}`;
        const done = () => {
          if (cancelled) return;
          allImages.current[si][fi] = img;
          loaded++;
          svcLoaded++;
          setLoadPct(Math.round((loaded / totalFrames) * 100));
          if (si === 0 && svcLoaded === svc.frameCount && !firstLoaded) {
             setFirstLoaded(true);
             onLoaded?.();
             // Show first frame instantly, no initial animation
             frameVals[0].set(0);
          }
        };
        img.onload = done;
        img.onerror = done;
      }
    });

    const onResize = () => {
      canvasRefs.current.forEach(canvas => {
        if (canvas) {
          canvas.width = canvas.offsetWidth * dpr;
          canvas.height = canvas.offsetHeight * dpr;
          const ctx = canvas.getContext("2d", { alpha: false });
          if (ctx) ctx.scale(dpr, dpr);
        }
      });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Render Loop for ALL canvases
  useEffect(() => {
    let raf: number;
    const render = () => {
      services.forEach((svc, i) => {
         const canvas = canvasRefs.current[i];
         const ctx = canvas?.getContext("2d", { alpha: false });
         if (!canvas || !ctx) return;
         
         const frame = Math.round(frameVals[i].get());
         const img = allImages.current[i]?.[Math.min(frame, svc.frameCount - 1)] ?? null;
         if (img) paintImage(ctx, img);
      });
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paintImage]);

  // Handle slide step changes
  useEffect(() => {
    if (!firstLoaded) return;
    const targetFrame = step === 0 ? 0 : services[activeServiceIdx].slides[step - 1].frameEnd;
    animate(frameVals[activeServiceIdx], targetFrame, { duration: 1.0, ease: "easeInOut" });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, activeServiceIdx, firstLoaded]);

  const doStep = useCallback((delta: number) => {
     setStep(s => {
        const next = s + delta;
        
        if (next > 3) {
           // Sequence finished for current service -> Unlock and go to next section
           lockedRef.current = false;
           setTimeout(() => {
              window.scrollBy({ top: 100, behavior: "smooth" });
           }, 50);
           return s;
        }

        if (next < 0) return 0;
        
        cooldownRef.current = true;
        setTimeout(() => { cooldownRef.current = false; }, 1200);
        return next;
     });
  }, []);

  // Listen for reset events from Navbar (Home click)
  useEffect(() => {
    const handleReset = async () => {
      setIsReseting(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
      
      // Fast "Rewind" effect: step backwards through services
      let currentIdx = activeServiceIdx;
      const rewindInterval = setInterval(() => {
        if (currentIdx > 0) {
          currentIdx--;
          setActiveServiceIdx(currentIdx);
          setStep(0);
          frameVals[currentIdx].set(0);
        } else {
          clearInterval(rewindInterval);
          setIsReseting(false);
        }
      }, 150); // Fast but visible steps
    };
    window.addEventListener("reset-hero", handleReset);
    return () => window.removeEventListener("reset-hero", handleReset);
  }, [activeServiceIdx, frameVals]);

  // Wheel capture logic
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!lockedRef.current && window.scrollY <= 10 && e.deltaY < 0) {
         lockedRef.current = true;
      }
      
      if (lockedRef.current) {
        if (window.scrollY > 0) window.scrollTo(0, 0);
        e.preventDefault();
        
        if (cooldownRef.current) return;
        
        if (e.deltaY > 20) {
           doStep(1);
        } else if (e.deltaY < -20) {
           doStep(-1);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    
    let touchStart = 0;
    const handleTS = (e: TouchEvent) => { touchStart = e.touches[0].clientY; };
    const handleTM = (e: TouchEvent) => {
      if (!lockedRef.current && window.scrollY <= 10 && e.touches[0].clientY > touchStart) {
         lockedRef.current = true;
      }
      if (lockedRef.current) {
        if (window.scrollY > 0) window.scrollTo(0, 0);
        e.preventDefault();
        if (cooldownRef.current) return;
        const deltaY = touchStart - e.touches[0].clientY;
        if (Math.abs(deltaY) > 40) {
           doStep(deltaY > 0 ? 1 : -1);
           touchStart = e.touches[0].clientY;
        }
      }
    };
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lockedRef.current && window.scrollY <= 10 && ["ArrowUp", "PageUp"].includes(e.code)) {
         lockedRef.current = true;
      }
      
      if (lockedRef.current) {
        if (["ArrowDown", "ArrowRight", "Space", "PageDown", "ArrowUp", "ArrowLeft", "PageUp"].includes(e.code)) {
          if (window.scrollY > 0) window.scrollTo(0, 0);
          e.preventDefault();
          
          if (cooldownRef.current) return;
          
          if (["ArrowDown", "ArrowRight", "Space", "PageDown"].includes(e.code)) {
            doStep(1);
          } else {
            doStep(-1);
          }
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTS, { passive: false });
    window.addEventListener("touchmove", handleTM, { passive: false });
    window.addEventListener("keydown", handleKeyDown, { passive: false });
    
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTS);
      window.removeEventListener("touchmove", handleTM);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [doStep]);

  const goPrev = () => {
    // Circular: wraps to last service
    const nextIdx = (activeServiceIdx - 1 + services.length) % services.length;
    setActiveServiceIdx(nextIdx);
    setStep(0);
    frameVals[nextIdx].set(0);
  };

  const goNext = () => {
    // Circular: last slide wraps back to first
    const nextIdx = (activeServiceIdx + 1) % services.length;
    setActiveServiceIdx(nextIdx);
    setStep(0);
    frameVals[nextIdx].set(0);
  };

  // Auto-advance every 15 seconds - resets on manual interaction
  useEffect(() => {
    if (!firstLoaded) return;
    const id = setInterval(() => {
      if (lockedRef.current) {
        // Only auto-advance when on step 0 (resting state)
        setActiveServiceIdx(prev => {
          const nextIdx = (prev + 1) % services.length;
          setStep(0);
          frameVals[nextIdx].set(0);
          return nextIdx;
        });
      }
    }, 15000); 
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firstLoaded, activeServiceIdx]);

  // Navigation Fix: Listen for disengage-scroll-lock
  useEffect(() => {
    const handleDisengage = () => {
      lockedRef.current = false;
      cooldownRef.current = true;
      setTimeout(() => { 
        // Only re-engage if we are actually at the top of the page
        if (window.scrollY < 100) lockedRef.current = true;
        cooldownRef.current = false; 
      }, 2500);
    };
    window.addEventListener("disengage-scroll-lock", handleDisengage);
    return () => window.removeEventListener("disengage-scroll-lock", handleDisengage);
  }, []);

  return (
    <section ref={sectionRef} id="services-section" className={styles.section}>
      <AnimatePresence>
        {!firstLoaded && (
          <motion.div 
            className={styles.loader}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.loaderLogoWrap}>
              <motion.div 
                layoutId="main-logo-shared"
                transition={{ 
                  type: "spring",
                  stiffness: 60,
                  damping: 18,
                  mass: 1.2
                }}
              >
                <NextImage 
                  src="/images/alrise-logo/l (1).png" 
                  alt="Logo" 
                  width={200} 
                  height={200} 
                  className={styles.loaderLogo}
                  style={{ objectFit: "contain" }}
                />
              </motion.div>
              <motion.span 
                layoutId="main-text-shared"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 60,
                  damping: 18,
                  mass: 1.2
                }}
                className={styles.loaderLogoText}
              >
                ALRISE
              </motion.span>
            </div>

            <div className={styles.loaderBar}>
              <div className={styles.loaderFill} style={{ width: `${loadPct}%` }} />
            </div>
            <p className={styles.loaderText}>Elevating Quality {loadPct}%</p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className={styles.sliderContainer}
        animate={{ opacity: isReseting ? 0 : 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className={styles.track} style={{ transform: `translateX(-${activeServiceIdx * 100}vw)` }}>
           {services.map((svc, i) => (
             <div key={svc.id} className={styles.slide}>
                <canvas 
                  ref={el => { canvasRefs.current[i] = el; }} 
                  className={styles.canvas} 
                />
                <div className={styles.vignette} />
                
                <AnimatePresence mode="wait">
                  {firstLoaded && activeServiceIdx === i && (
                    <motion.div
                      key={`${svc.id}-${step}`}
                      initial={
                        step === 0 ? { opacity: 0, x: -60, rotateY: -15 } :
                        step === 1 ? { opacity: 0, x: 60, rotateY: 15 } :
                        step === 2 ? { opacity: 0, scale: 0.85, y: 30 } :
                        { opacity: 0, y: 40 }
                      }
                      animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotateY: 0 }}
                      exit={
                        step === 0 ? { opacity: 0, x: 60, filter: "blur(8px)" } :
                        step === 1 ? { opacity: 0, x: -60, filter: "blur(8px)" } :
                        step === 2 ? { opacity: 0, scale: 1.15, filter: "blur(8px)" } :
                        { opacity: 0, y: -40, filter: "blur(8px)" }
                      }
                      transition={{ 
                        duration: 0.9, 
                        ease: [0.16, 1, 0.3, 1], // Apple-grade spring-like ease
                      }}
                      className={styles.textOverlay}
                    >
                      <motion.h1 
                        className={styles.heading}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                      >
                        {svc.slides[step].heading}
                      </motion.h1>
                      <motion.p 
                        className={styles.subheading}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35, duration: 0.6 }}
                      >
                        {svc.slides[step].subheading}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
             </div>
           ))}
        </div>
      </motion.div>

      {firstLoaded && (
        <>
          {/* Bottom Indicators */}
          <div className={styles.pill}>
            {services.map((svc, i) => (
              <button
                key={svc.id}
                className={`${styles.pillDot} ${i === activeServiceIdx ? styles.pillDotActive : ""}`}
                onClick={() => {
                   setActiveServiceIdx(i);
                   setStep(0);
                   frameVals[i].set(0);
                }}
                aria-label={`Go to ${svc.id}`}
              />
            ))}
          </div>

          {/* LEFT ARROW */}
          <button
            className={`${styles.arrow} ${styles.arrowLeft}`}
            onClick={goPrev}
            aria-label="Previous service"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* RIGHT ARROW */}
          <button
            className={`${styles.arrow} ${styles.arrowRight}`}
            onClick={goNext}
            aria-label="Next service"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className={styles.serviceLabel}>
            <span className={styles.serviceLabelSub}>0{activeServiceIdx + 1} / 0{services.length}</span>
            <p className={styles.serviceLabelText}>
              {services[activeServiceIdx].id.replace(/-/g, " ")}
            </p>
          </div>
        </>
      )}
    </section>
  );
}
