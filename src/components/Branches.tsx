"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { branches } from "@/data/content";
import styles from "./Branches.module.css";

export default function Branches() {
  return (
    <section id="branches" className={styles.section}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
        >
          <span className="overline">Our Presence</span>
          <h2 className="heading-lg">Across India</h2>
          <div className={styles.underline} />
          <p className="body-lg" style={{ maxWidth: 520, margin: "20px auto 0", opacity: 0.8 }}>
            Alrise Elevators maintains a growing network of branches ensuring
            prompt service, maintenance, and installation wherever you are.
          </p>
        </motion.div>

        <motion.div 
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
        >
          {branches.map((branch, i) => (
            <motion.div
              key={branch.city}
              className={`${styles.branchCard} ${branch.isHQ ? styles.hq : ""}`}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              whileHover="hover"
              id={`branch-${branch.city.toLowerCase()}`}
            >
              {/* Background City Image */}
              <div className={styles.imageContainer}>
                <Image
                  src={branch.image}
                  alt={branch.city}
                  fill
                  className={styles.bgImage}
                  style={{ objectFit: "cover" }}
                />
                <div className={styles.overlay} />
              </div>

              {/* Content Overlay */}
              <div className={styles.content}>
                <div className={styles.topRow}>
                  <div className={styles.pinWrapper}>
                    <div className={styles.pinPulse} />
                    <span className={styles.pinIcon}>{branch.isHQ ? "🏢" : "📍"}</span>
                  </div>
                  {branch.isHQ && <span className={styles.hqBadge}>Headquarters</span>}
                </div>
                
                <div className={styles.bottomInfo}>
                  <h3 className={styles.branchCity}>{branch.city}</h3>
                  <p className={styles.branchState}>{branch.state}</p>
                </div>
              </div>

              {/* Hover Frame Effect */}
              <motion.div 
                className={styles.hoverFrame}
                variants={{
                  hover: { opacity: 1, scale: 1 },
                  initial: { opacity: 0, scale: 1.05 }
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA banner */}
        <motion.div
          className={styles.cta}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className={styles.ctaContent}>
            <h3 className={styles.ctaTitle}>Don&apos;t see your city?</h3>
            <p className={styles.ctaText}>We&apos;re expanding rapidly. Reach out and we&apos;ll serve you.</p>
          </div>
          <a href="#contact" className={styles.ctaBtn} id="branches-contact-cta">
            Contact Us Now →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
