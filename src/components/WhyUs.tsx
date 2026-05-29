"use client";

import { motion } from "framer-motion";
import { whyUsPoints } from "@/data/content";
import styles from "./WhyUs.module.css";

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as any
    }
  })
};

export default function WhyUs() {
  return (
    <section id="why-us" className={styles.section}>
      {/* Editorial Background Text */}
      <div className={styles.bgTextContainer}>
        <motion.span 
          className={styles.bgText}
          initial={{ x: "10%", opacity: 0.03 }}
          whileInView={{ x: "-10%", opacity: 0.05 }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "mirror" }}
        >
          EXCELLENCE
        </motion.span>
      </div>

      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className={styles.overline}>Our Advantage</span>
          <h2 className={styles.title}>Why Choose Alrise</h2>
          <div className={styles.underline} />
          <p className={styles.description}>
            Redefining vertical mobility through uncompromising safety protocols 
            and world-class engineering standards.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {whyUsPoints.map((point, i) => (
            <motion.div
              key={point.title}
              className={`${styles.card} ${i === 0 || i === 3 ? styles.wide : ""}`}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={i}
              whileHover={{ 
                y: -10,
                borderColor: "rgba(200, 169, 110, 0.4)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(200, 169, 110, 0.1)"
              }}
            >
              <div className={styles.cardGlow} />
              
              <div className={styles.cardHeader}>
                <div className={styles.iconBox}>
                  <span className={styles.icon}>{point.icon}</span>
                </div>
                <span className={styles.index}>0{i + 1}</span>
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{point.title}</h3>
                <p className={styles.cardDesc}>{point.description}</p>
              </div>

              {/* Decorative Corner */}
              <div className={styles.cornerDecor} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Commitment Block */}
        <div className={styles.commitment}>
          <div className={styles.commInner}>
            <p>Our commitment is <strong>Zero Compromise</strong> on every lift erection and service.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
