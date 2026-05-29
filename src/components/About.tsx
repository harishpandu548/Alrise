"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./About.module.css";

const milestones = [
  { year: "15+", label: "Years Experience" },
  { year: "ISO", label: "Certified Excellence" },
  { year: "1200+", label: "Lifts Maintained" },
  { year: "24/7", label: "Rapid Response" },
];

const serviceBrands = [
  "KONE", "Johnson", "Schneider", "Thyssenkrupp", "Otis", "Mitsubishi", "Home Elevators", "Hydraulic Lifts"
];

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left — Visual & Milestones */}
          <motion.div
            className={styles.visual}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.imageCard}>
              <div className={styles.imageInner}>
                <Image
                  src="/images/alrise-lift-imgs-1/ezgif-frame-001.jpg"
                  alt="Alrise Elevator Engineering"
                  fill
                  className={styles.realImage}
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className={styles.experienceBadge}>
                <span className={styles.xpYears}>15+</span>
                <span className={styles.xpText}>Years of Unmatched Expertise</span>
              </div>
            </div>

            <div className={styles.milestones}>
              {milestones.map((m, i) => (
                <motion.div 
                  key={m.label} 
                  className={styles.milestone}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className={styles.milestoneVal}>{m.year}</span>
                  <span className={styles.milestoneLbl}>{m.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Detailed Story */}
          <motion.div
            className={styles.text}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className={styles.overline}>Our Heritage & Vision</span>
            <h2 className={styles.heading}>
              Elevating Hyderabad with <br />
              <span className={styles.goldText}>Precision Engineering</span>
            </h2>

            <p className={styles.description}>
              Ever since our inception, <strong>Alrise Elevators</strong> has been committed to providing safe, modern, efficient, and reliable vertical services. Founded by <strong>Pramod Kumar Shukla</strong> and <strong>Rishi Shukla Sunny</strong>, we have built a reputation for excellence across Hyderabad, serving both residential and commercial sectors.
            </p>

            <p className={styles.description} style={{ marginTop: "-20px" }}>
              Our engineering philosophy is rooted in the belief that vertical transportation is more than just a convenience—it is a critical infrastructure that demands zero-compromise safety. We leverage advanced diagnostics and premium spare parts to ensure that every lift we service operates at peak performance, year after year. 
            </p>

            <p className={styles.description} style={{ marginTop: "-20px" }}>
              At Alrise, we specialize in the complete lifecycle of vertical mobility. From custom-designed luxury home elevators to high-capacity industrial freight lifts, our team manages everything from initial site assessment to final safety certification. Our long-term partnership approach means we don't just install and leave; we provide proactive maintenance and modernization services that ensure your investment remains world-class for decades.
            </p>

            <div className={styles.infoBox}>
              <h3 className={styles.boxTitle}>Comprehensive AMC & Services</h3>
              <p className={styles.boxText}>
                We offer specialized lift services and AMC for all global brands. Whether it is <strong>Kone, Johnson, Schneider,</strong> or custom <strong>Hydraulic and Vacuum lifts</strong>, our solutions are quality-centric and executed within strict time limits.
              </p>
              <div className={styles.brandTagGrid}>
                {serviceBrands.map(brand => (
                  <span key={brand} className={styles.brandTag}>{brand}</span>
                ))}
              </div>
            </div>

            <div className={styles.philosophy}>
              <div className={styles.quoteIcon}>“</div>
              <p className={styles.quoteText}>
                It is our belief that the safe way is the only way.
              </p>
              <div className={styles.foundersSignature}>
                <div className={styles.founderGroup}>
                  <span className={styles.signatureName}>Pramod Kumar Shukla</span>
                  <span className={styles.signatureName}>Rishi Shukla Sunny</span>
                </div>
                <span className={styles.signatureTitle}>Founding Directors</span>
              </div>
            </div>

            <div className={styles.contactFooter}>
              <div className={styles.contactDetail}>
                <span className={styles.contactLabel}>Direct Consultation:</span>
                <a href="tel:+919642308332" className={styles.contactLink}>+91 9642308332</a>
                <span className={styles.divider}>|</span>
                <a href="tel:+918886229900" className={styles.contactLink}>8886229900</a>
              </div>
              <div className={styles.actions}>
                <a 
                  href="#contact" 
                  className={styles.primaryBtn}
                  onClick={() => window.dispatchEvent(new CustomEvent("disengage-scroll-lock"))}
                >
                  Work With Us →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
