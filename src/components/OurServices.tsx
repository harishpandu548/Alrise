"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./OurServices.module.css";

const servicesList = [
  { 
    id: "01", 
    title: "Lift Installation", 
    image: "/images/alrise-lift-imgs-1/ezgif-frame-119.jpg", 
    description: "Custom-designed vertical transport systems, from initial conceptual design to final safety certification.",
    features: ["Commercial & Residential", "High-Speed Tech", "Safety Certified"]
  },
  { 
    id: "02", 
    title: "Escalator Installation", 
    image: "/images/alrise-Escalator-imgs-2/ezgif-frame-120.jpg", 
    description: "High-performance systems engineered for commercial hubs and transit networks with heavy-duty durability.",
    features: ["Heavy Duty Design", "Energy Efficient", "Weather Proof"]
  },
  { 
    id: "03", 
    title: "Travelator Installation", 
    image: "/images/alrise-Travelator-imgs-3/ezgif-frame-120.jpg", 
    description: "Seamless horizontal mobility solutions designed for airports, hospitals, and large infrastructures.",
    features: ["Smart Sensing", "Low Noise", "Sync Controls"]
  },
  { 
    id: "04", 
    title: "Elevator Modifications", 
    image: "/images/alrise-ElevatorModifications-imgs-4/ezgif-frame-090.jpg", 
    description: "Modernizing aging systems with advanced technology, energy retrofits, and premium upgrades.",
    features: ["Component Upgrade", "Speed Optimization", "Aesthetic Refinement"]
  },
  { 
    id: "05", 
    title: "Elevator Maintenance", 
    image: "/images/alrise-elevator_maintainance-imgs-5/ezgif-frame-120.jpg", 
    description: "24/7 proactive monitoring and precision care for all major brands, ensuring zero downtime.",
    features: ["24/7 Support", "Genuine Parts", "ISO Certified Process"]
  }
];

export default function OurServices() {
  const [expandedIdx, setExpandedIdx] = useState<number>(0);

  return (
    <section id="services" className={styles.section}>
      <div className="container-wide">
        {/* SERVICES HEADER */}
        <div className={styles.header}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className={styles.tagWrapper}
          >
            <span className={styles.tag}>Precision Engineering</span>
          </motion.div>
          
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            Our Expertise
          </motion.h2>
          
          <motion.div 
            className={styles.underline} 
            initial={{ width: 0 }}
            whileInView={{ width: 120 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          <motion.p 
            className={styles.headerDesc}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            Providing world-class vertical mobility solutions with precision engineering and 
            unmatched safety standards across every installation.
          </motion.p>
        </div>

        {/* INTERACTIVE ACCORDION */}
        <div className={styles.accordion}>
          {servicesList.map((service, i) => (
            <motion.div
              key={service.id}
              className={`${styles.card} ${expandedIdx === i ? styles.expanded : ""}`}
              onMouseEnter={() => setExpandedIdx(i)}
              animate={{ 
                flex: expandedIdx === i ? 14 : 1, 
              }}
              transition={{ 
                duration: 0.7, 
                ease: [0.22, 1, 0.36, 1] 
              }}
            >
              <div className={styles.imageWrapper}>
                <motion.div
                  className={styles.imageInner}
                  animate={{ 
                    scale: expandedIdx === i ? 1.05 : 1,
                  }}
                  transition={{ duration: 1.2 }}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                  />
                </motion.div>
                <div className={styles.overlay} />
              </div>

              <div className={styles.cardContent}>
                <div className={styles.bottomRow}>
                  <motion.div 
                    className={styles.numberCircle}
                    animate={{ 
                      scale: expandedIdx === i ? 1.1 : 1,
                    }}
                  >
                    {service.id}
                  </motion.div>

                  <div className={styles.textDetails}>
                    <AnimatePresence mode="wait">
                      {expandedIdx === i && (
                        <motion.div
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={{
                            hidden: { opacity: 0 },
                            visible: { 
                              opacity: 1,
                              transition: { staggerChildren: 0.08 }
                            }
                          }}
                        >
                          <motion.h3 
                            className={styles.serviceTitle}
                            variants={{
                              hidden: { opacity: 0, x: -10 },
                              visible: { opacity: 1, x: 0 }
                            }}
                          >
                            {service.title}
                          </motion.h3>
                          <motion.p 
                            className={styles.description}
                            variants={{
                              hidden: { opacity: 0, y: 5 },
                              visible: { opacity: 1, y: 0 }
                            }}
                          >
                            {service.description}
                          </motion.p>
                          
                          <motion.div 
                            className={styles.features}
                            variants={{
                              hidden: { opacity: 0 },
                              visible: { opacity: 1 }
                            }}
                          >
                            {service.features.map((feat, fi) => (
                              <span key={fi} className={styles.featureItem}>
                                {feat}
                              </span>
                            ))}
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* NEW PREMIUM BOTTOM INFO BLOCK */}
        <div className={styles.premiumBottom}>
          <div className={styles.bottomContent}>
            <motion.div 
              className={styles.bottomLeft}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className={styles.bottomHeading}>Why Alrise is the Industry Benchmark</h3>
              <p className={styles.bottomText}>
                Our commitment to engineering excellence goes beyond installation. 
                We integrate smart IoT monitoring, high-efficiency V3F drives, and 
                premium aesthetics to ensure your vertical transport is a symbol of 
                reliability and luxury.
              </p>
              <div className={styles.bottomCtaWrap}>
                <a 
                  href="#contact" 
                  className={styles.bottomBtn}
                  onClick={() => window.dispatchEvent(new CustomEvent("disengage-scroll-lock"))}
                >
                  Get a Quote <span>→</span>
                </a>
                <div className={styles.trustBadge}>
                  <span className={styles.trustIcon}>🏆</span>
                  <div>
                    <p className={styles.trustTitle}>ISO 9001:2015</p>
                    <p className={styles.trustSub}>Certified Excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className={styles.bottomRight}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 }}
            >
              <div className={styles.advantageGrid}>
                {[
                  { title: "Smart Monitoring", desc: "Real-time health tracking" },
                  { title: "Silent Drives", desc: "Near-zero decibel operation" },
                  { title: "Energy Savings", desc: "Up to 40% less consumption" },
                  { title: "Rapid Support", desc: "Under 60-min response time" }
                ].map((item, idx) => (
                  <div key={idx} className={styles.advItem}>
                    <div className={styles.advPoint} />
                    <div>
                      <h4 className={styles.advTitle}>{item.title}</h4>
                      <p className={styles.advDesc}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
