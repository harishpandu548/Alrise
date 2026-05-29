"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./Products.module.css";

const productsList = [
  { id: 1, title: "Passenger Lifts",        image: "/images/typeofProducts/Passenger Lift.jpeg" },
  { id: 2, title: "Premium Home Elevators", image: "/images/typeofProducts/Premium Home Elevators.jpeg" },
  { id: 3, title: "MRL Lifts",              image: "/images/typeofProducts/MRL LIFT.jpeg" },
  { id: 4, title: "Hydraulic Lifts",        image: "/images/typeofProducts/Hydraulic Elevators.jpeg" },
  { id: 5, title: "Hospital Lifts",         image: "/images/typeofProducts/hospital lift.jpeg" },
  { id: 6, title: "Car Lifts",              image: "/images/typeofProducts/car lift.jpeg" },
];

export default function Products() {
  const [activeSlide, setActiveSlide] = useState(-1);

  const sectionRef    = useRef<HTMLDivElement>(null);
  const slideRef      = useRef(-1);
  const isLockedRef   = useRef(false);
  const cooldownRef   = useRef(false);
  const rafRef        = useRef<number | null>(null);

  /* ─── helpers ─────────────────────────────────────────── */
  const updateSlide = (s: number) => {
    slideRef.current = s;
    setActiveSlide(s);
  };

  /** Keep the page forcefully pinned to sectionTop for `frames` animation frames */
  const pinTo = (target: number, frames = 90) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let i = 0;
    const loop = () => {
      window.scrollTo(0, target);
      i++;
      if (i < frames && isLockedRef.current) {
        rafRef.current = requestAnimationFrame(loop);
      }
    };
    rafRef.current = requestAnimationFrame(loop);
  };

  const unlock = () => {
    isLockedRef.current = false;
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    document.body.style.overflow = "";
  };

  /* ─── LOCK: engage scroll-lock BEFORE section enters viewport ─── */
  useEffect(() => {
    const engage = (fromBottom: boolean) => {
      if (isLockedRef.current || cooldownRef.current) return;
      isLockedRef.current = true;

      if (fromBottom) {
        updateSlide(productsList.length - 1);
      } else {
        updateSlide(-1);
      }

      const target = sectionRef.current!.offsetTop;
      document.body.style.overflow = "hidden";
      window.scrollTo(0, target);
      pinTo(target, 120);
    };

    // Re-check if section is in viewport and needs re-engaging
    const tryReEngage = () => {
      if (!sectionRef.current || isLockedRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const viewTop    = window.scrollY;
      const viewBottom = viewTop + window.innerHeight;
      const sectionBottom = sectionTop + window.innerHeight;
      const inView = viewTop < sectionBottom && viewBottom > sectionTop;
      if (inView) engage(viewTop > sectionTop);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;
        if (cooldownRef.current) {
          // Observer fired while cooldown active — re-check once cooldown clears
          setTimeout(tryReEngage, 1100);
          return;
        }
        const sectionTop = sectionRef.current?.offsetTop ?? 0;
        engage(window.scrollY > sectionTop);
      },
      {
        // Catch 150px BEFORE section edge — works for slow AND fast scroll
        rootMargin: "150px 0px 150px 0px",
        threshold: 0,
      }
    );

    // Backup: scroll listener catches re-entry when observer has already fired
    const onScroll = () => {
      if (isLockedRef.current || cooldownRef.current) return;
      tryReEngage();
    };

    const onDisengage = () => {
      unlock();
      cooldownRef.current = true;
      // Long cooldown to allow smooth scroll navigation to complete
      setTimeout(() => { cooldownRef.current = false; }, 2500);
    };

    if (sectionRef.current) observer.observe(sectionRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("disengage-scroll-lock", onDisengage);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("disengage-scroll-lock", onDisengage);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ─── NAVIGATION: wheel / touch / keyboard ─────────────── */
  useEffect(() => {
    let wheelAcc = 0;

    const move = (dir: 1 | -1) => {
      if (!isLockedRef.current || cooldownRef.current) return;

      const next = slideRef.current + dir;

      if (dir > 0) {
        if (next <= productsList.length - 1) {
          // next slide
          updateSlide(next);
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 900);
        } else {
          // exit DOWN
          unlock();
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 1000);
          window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
        }
      } else {
        if (next >= -1) {
          // prev slide
          updateSlide(next);
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 900);
        } else {
          // exit UP
          unlock();
          cooldownRef.current = true;
          setTimeout(() => { cooldownRef.current = false; }, 1000);
          window.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
        }
      }
    };

    /* wheel — threshold 15 catches slow and fast swipes */
    const onWheel = (e: WheelEvent) => {
      if (!isLockedRef.current) return;
      e.preventDefault();
      if (cooldownRef.current) { wheelAcc = 0; return; }
      wheelAcc += e.deltaY;
      if (Math.abs(wheelAcc) > 15) { move(wheelAcc > 0 ? 1 : -1); wheelAcc = 0; }
    };

    /* touch */
    let touchY = 0;
    const onTS = (e: TouchEvent) => { touchY = e.touches[0].clientY; };
    const onTM = (e: TouchEvent) => {
      if (!isLockedRef.current) return;
      e.preventDefault();
      if (cooldownRef.current) return;
      const delta = touchY - e.touches[0].clientY;
      if (Math.abs(delta) > 40) { move(delta > 0 ? 1 : -1); touchY = e.touches[0].clientY; }
    };

    /* keyboard */
    const onKey = (e: KeyboardEvent) => {
      if (!isLockedRef.current) return;
      if (["ArrowDown","ArrowRight","Space","PageDown"].includes(e.code)) { e.preventDefault(); move(1); }
      if (["ArrowUp","ArrowLeft","PageUp"].includes(e.code))             { e.preventDefault(); move(-1); }
    };

    window.addEventListener("wheel",      onWheel, { passive: false });
    window.addEventListener("touchstart", onTS,    { passive: true  });
    window.addEventListener("touchmove",  onTM,    { passive: false });
    window.addEventListener("keydown",    onKey,   { passive: false });
    return () => {
      window.removeEventListener("wheel",      onWheel);
      window.removeEventListener("touchstart", onTS);
      window.removeEventListener("touchmove",  onTM);
      window.removeEventListener("keydown",    onKey);
    };
  }, []);

  /* ─── RENDER ────────────────────────────────────────────── */
  return (
    <section ref={sectionRef} id="products" className={styles.carouselSection}>
      <div className={styles.stickyContainer}>

        {/* Centred intro title → top-left when carousel starts */}
        <motion.div
          className={styles.header}
          animate={{
            top:            activeSlide === -1 ? "50%"   : "80px",
            left:           activeSlide === -1 ? "50%"   : "48px",
            x:              activeSlide === -1 ? "-50%"  : "0%",
            y:              activeSlide === -1 ? "-50%"  : "0%",
            scale:          activeSlide === -1 ? 1.4     : 0.7,
            transformOrigin:activeSlide === -1 ? "center center" : "left top",
          }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
        >
          <span className={styles.headerSubtitle}>What We Offer</span>
          <h2 className={styles.headerTitle}>Type of Products</h2>
        </motion.div>

        {/* Horizontal carousel */}
        <motion.div
          className={styles.trackWrapper}
          animate={{ opacity: activeSlide === -1 ? 0 : 1 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className={styles.track}
            animate={{ x: `-${Math.max(0, activeSlide) * 100}vw` }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {productsList.map((product, idx) => (
              <div key={product.id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="100vw"
                    priority={idx === 0}
                  />
                  <div className={styles.overlay} />
                  <AnimatePresence mode="wait">
                    {activeSlide === idx && (
                      <motion.h3
                        key={product.id}
                        className={styles.cardTitle}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                      >
                        {product.title}
                      </motion.h3>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Slide counter dots */}
        {activeSlide >= 0 && (
          <div className={styles.dots}>
            {productsList.map((_, i) => (
              <div
                key={i}
                className={`${styles.dot} ${i === activeSlide ? styles.dotActive : ""}`}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
