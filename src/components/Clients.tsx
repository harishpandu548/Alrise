"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Clients.module.css";

const featuredNames = [
  "RELIANCE", "AIR INDIA", "ESIC", "JNTUH", 
  "HYD CENTRAL", "KALYAN JEWELLERS", "MOVIE TIMES", "& MANY MORE..."
];

const row1 = [
  { name: "Air India", src: "/images/logos_alrise/AIr india.png" },
  { name: "Altruist", src: "/images/logos_alrise/altruist.png" },
  { name: "Central", src: "/images/logos_alrise/central.png" },
  { name: "Gateway", src: "/images/logos_alrise/gate way to exc.png" },
  { name: "HAL", src: "/images/logos_alrise/hal.png" },
];

const row2 = [
  { name: "Joyalukkas", src: "/images/logos_alrise/joyallukkas.png" },
  { name: "Kalyan", src: "/images/logos_alrise/kalyan.png" },
  { name: "Manepally", src: "/images/logos_alrise/manepally.jfif" },
  { name: "Movie Time", src: "/images/logos_alrise/movie time.jfif" },
  { name: "Reliance", src: "/images/logos_alrise/reliance (1).png" },
];

// Double for seamless loop
const doubleRow1 = [...row1, ...row1, ...row1];
const doubleRow2 = [...row2, ...row2, ...row2];

export default function Clients() {
  return (
    <section className={styles.section}>
      <div className="container">
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.subtitle}>Our Legacy</span>
          <h2 className={styles.title}>Our Happy Clients</h2>
          <div className={styles.underline} />
        </motion.div>
      </div>

      <div className={styles.sliderContainer}>
        {/* ROW 1: Moves Left */}
        <div className={styles.sliderWrapper}>
          <motion.div 
            className={styles.marquee}
            animate={{ x: [0, -1800] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {doubleRow1.map((logo, index) => (
              <div key={`r1-${index}`} className={styles.logoCard}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className={styles.logoImage}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ROW 2: Moves Right */}
        <div className={styles.sliderWrapper}>
          <motion.div 
            className={styles.marquee}
            animate={{ x: [-1800, 0] }}
            transition={{ 
              duration: 35, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {doubleRow2.map((logo, index) => (
              <div key={`r2-${index}`} className={styles.logoCard}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={logo.src}
                    alt={logo.name}
                    fill
                    className={styles.logoImage}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Featured Names Typography Section — Now at the bottom */}
      <div className="container">
        <div className={styles.featuredNamesContainer}>
          {featuredNames.map((name, i) => (
            <motion.span
              key={name}
              className={styles.featuredName}
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
            >
              {name}
              {i < featuredNames.length - 1 && <span className={styles.dot}>•</span>}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
