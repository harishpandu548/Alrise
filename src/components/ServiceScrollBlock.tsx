import { useEffect, useRef, useState } from "react";
import { useScroll, motion, AnimatePresence, useTransform, MotionValue, useSpring } from "framer-motion";
import styles from "./ServiceScrollBlock.module.css";

interface TextSlide {
  heading: string;
  subheading: string;
  frameStart: number;
  frameEnd: number;
}

interface ServiceGroup {
  id: string;
  imagePath: string;
  frameCount: number;
  slides: TextSlide[];
  ext?: string;
}

// Reusable text overlay component
function TextSection({
  title, subtitle, progress, range, align = 'left',
}: {
  title: string; subtitle: string
  progress: MotionValue<number>; range: number[]
  align?: 'left' | 'right'
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);
  const blur = useTransform(progress, range, [6, 0, 0, 6]);

  return (
    <motion.div
      className={`${styles.textSection} ${align === 'left' ? styles.left : styles.right}`}
      style={{ opacity, y, filter: `blur(${blur.get()}px)` }}
    >
      <motion.div
        className={styles.accentLine}
        style={{ scaleX: useTransform(progress, range, [0, 1, 1, 0]), transformOrigin: align === 'left' ? 'left' : 'right' }}
      />
      <h2 className={styles.heading}>
        {title}
      </h2>
      <p className={styles.subheading}>
        {subtitle}
      </p>
    </motion.div>
  );
}

export default function ServiceScrollBlock({ 
  service, index, total, containerRef: mainContainerRef 
}: { 
  service: ServiceGroup, index: number, total: number, containerRef: React.RefObject<HTMLDivElement | null> 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
    container: mainContainerRef,
  });

  // Butter-smooth spring for the scroll progress (Apple/Awwwards style)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  // Preload images for just this service
  useEffect(() => {
    const imgs: HTMLImageElement[] = new Array(service.frameCount);
    let count = 0;
    let active = true;
    const extension = service.ext || "jpg";

    setImages([]);
    setLoaded(false);
    setLoadProgress(0);

    for (let i = 1; i <= service.frameCount; i++) {
      const img = new Image();
      const idx = i - 1;
      const frameNum = String(i).padStart(3, "0");
      img.src = `${service.imagePath}/ezgif-frame-${frameNum}.${extension}`;
      
      img.onload = () => {
        if (!active) return;
        imgs[idx] = img;
        count++;
        setLoadProgress(Math.round((count / service.frameCount) * 100));
        if (count === service.frameCount) {
          setImages([...imgs]);
          setLoaded(true);
          drawFrame(imgs[0], imgs[1], 0);
        }
      };
      
      img.onerror = () => {
        if (!active) return;
        count++;
        setLoadProgress(Math.round((count / service.frameCount) * 100));
        if (count === service.frameCount) {
          setImages([...imgs]);
          setLoaded(true);
        }
      };
    }
    return () => { active = false; };
  }, [service]);

  const drawFrame = (img1: HTMLImageElement | undefined, img2: HTMLImageElement | undefined, fraction: number) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio : 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, rect.width, rect.height);

    const drawImg = (img: HTMLImageElement, alpha: number) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = rect.width / rect.height;
      let dw: number, dh: number, ox: number, oy: number;

      if (imgRatio > canvasRatio) {
        dh = rect.height; dw = dh * imgRatio; ox = (rect.width - dw) / 2; oy = 0;
      } else {
        dw = rect.width; dh = dw / imgRatio; ox = 0; oy = (rect.height - dh) / 2;
      }

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, ox, oy, dw, dh);
    };

    if (img1 && fraction < 1) drawImg(img1, 1);
    if (img2 && fraction > 0) drawImg(img2, fraction);
    ctx.globalAlpha = 1;
  };

  // Sync canvas with smoothProgress
  // We apply a "checkpoint" mapping: 
  // 0-0.1: stay at frame 0
  // 0.1-0.9: play through frames 1 to max
  // 0.9-1.0: stay at last frame (checkpoint)
  useEffect(() => {
    if (images.length === 0) return;
    const unsub = smoothProgress.on("change", (v) => {
      // Linear mapping with pause at ends
      let mappedV = (v - 0.1) / 0.8;
      if (mappedV < 0) mappedV = 0;
      if (mappedV > 1) mappedV = 1;

      const exactFrame = mappedV * (service.frameCount - 1);
      const frame1 = Math.floor(exactFrame);
      const frame2 = Math.min(service.frameCount - 1, frame1 + 1);
      const fraction = exactFrame - frame1;
      
      requestAnimationFrame(() => drawFrame(images[frame1], images[frame2], fraction));
    });
    return () => unsub();
  }, [smoothProgress, images, service.frameCount]);

  useEffect(() => {
    const onResize = () => {
      const v = smoothProgress.get();
      let mappedV = (v - 0.1) / 0.8;
      if (mappedV < 0) mappedV = 0;
      if (mappedV > 1) mappedV = 1;

      const exactFrame = mappedV * (service.frameCount - 1);
      const frame1 = Math.floor(exactFrame);
      const frame2 = Math.min(service.frameCount - 1, frame1 + 1);
      const fraction = exactFrame - frame1;
      
      requestAnimationFrame(() => drawFrame(images[frame1], images[frame2], fraction));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [smoothProgress, images, service.frameCount]);

  const getRange = (startFrame: number, endFrame: number) => {
    const start = startFrame / service.frameCount;
    const end = endFrame / service.frameCount;
    const fade = (end - start) * 0.15;
    return [
      Math.max(0, start),
      Math.min(1, start + fade),
      Math.max(0, end - fade),
      Math.min(1, end)
    ];
  };

  const headerOpacity = useTransform(smoothProgress, [0, 0.1, 0.85, 1], [0, 1, 1, 0]);
  const headerScale = useTransform(smoothProgress, [0, 0.1, 0.85, 1], [0.9, 1, 1, 1.1]);

  return (
    <div id={service.id} ref={containerRef} className={styles.container}>
      <div className={styles.sticky}>
        <AnimatePresence>
          {!loaded && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className={styles.loaderOverlay}
            >
              <p className={styles.loaderText}>
                Loading {service.id.replace(/-/g, ' ')}...
              </p>
              <div className={styles.loaderTrack}>
                <motion.div
                  className={styles.loaderFill}
                  initial={{ width: "0%" }}
                  animate={{ width: `${loadProgress}%` }}
                  transition={{ duration: 0.15 }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <canvas
          ref={canvasRef}
          className={styles.canvas}
          style={{ opacity: loaded ? 1 : 0 }}
        />

        <div className={styles.vignette} />

        <div className={styles.overlays}>
          {service.slides.map((slide, i) => (
            <TextSection
              key={i}
              title={slide.heading}
              subtitle={slide.subheading}
              progress={smoothProgress}
              range={getRange(slide.frameStart, slide.frameEnd)}
              align={i % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>

        <motion.div 
          className={styles.header}
          style={{ opacity: headerOpacity, scale: headerScale }}
        >
          <div className={styles.headerTitleWrap}>
            <h2 className={styles.headerTitle}>ALRISE</h2>
          </div>
          <p className={styles.headerSub}>Elevating Excellence</p>
        </motion.div>

        <div className={styles.counter}>
          <p className={styles.counterText}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} — {service.id.replace(/-/g, " ")}
          </p>
        </div>
      </div>
    </div>
  );
}
