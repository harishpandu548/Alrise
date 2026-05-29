"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import styles from "./Footer.module.css";

const links = {
  Services: ["Elevator Maintenance", "Escalator Installation", "Travelator Installation", "Lift Installation", "Elevator Modifications"],
  Products: ["Home Elevators", "Passenger Lift", "Hospital Lift", "Car Lift", "MRL Lift", "Hydraulic Elevators"],
  Company: ["About Us", "Why Choose Us", "Our Branches", "Clients"],
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 1, 0.5, 1] as any },
  }),
};

// SVG Icons
const Icons = {
  WhatsApp: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.222-4.032c1.503.893 3.129 1.364 4.791 1.365 5.385 0 9.766-4.381 9.769-9.766.002-2.61-1.014-5.059-2.861-6.908-1.847-1.847-4.296-2.863-6.905-2.864-5.388 0-9.767 4.381-9.77 9.766 0 1.762.471 3.478 1.363 5.011l-1.03 3.761 3.843-1.009zm11.431-7.006c-.3-.149-1.774-.875-2.048-.976-.276-.1-.476-.149-.676.149-.2.299-.775.976-.95.175s-.35-.249-.65-.399c-.3-.15-1.263-.465-2.403-1.481-.887-.791-1.487-1.769-1.662-2.068-.175-.299-.019-.461.13-.609.135-.133.3-.349.45-.523.15-.174.2-.299.3-.499.1-.199.05-.374-.025-.524-.075-.15-.676-1.628-.926-2.226-.24-.581-.48-.5-.66-.509-.17-.008-.364-.01-.559-.01-.195 0-.511.073-.779.373-.268.299-1.026 1.023-1.026 2.492s1.071 2.889 1.221 3.089c.15.199 2.107 3.217 5.105 4.512.714.308 1.271.492 1.706.631.715.227 1.365.195 1.879.118.572-.085 1.774-.725 2.024-1.423.25-.699.25-1.297.175-1.422-.075-.125-.275-.199-.575-.349z"/></svg>
  ),
  LinkedIn: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
  ),
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
  )
};

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const scrollTo = (id: string) => {
    // Unlock all scroll-locked sections (Hero, Products, etc.)
    window.dispatchEvent(new CustomEvent("disengage-scroll-lock"));
    
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <footer ref={ref} className={styles.footer}>
      {/* Animated gold top line */}
      <motion.div
        className={styles.topLine}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1] }}
        style={{ transformOrigin: "left" }}
      />

      <div className={`container ${styles.inner}`}>
        {/* Brand */}
        <motion.div
          className={styles.brand}
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <div className={styles.logoWrap}>
            <Image 
              src="/images/alrise-logo/l (1).png" 
              alt="Alrise Logo" 
              width={85} 
              height={85} 
              className={styles.logoImage}
            />
            <span className={styles.logoText}>
              Alrise Elevators
              <em>All Types of Lift Erection &amp; Services</em>
            </span>
          </div>
          <p className={styles.tagline}>
            Safe, modern, efficient, and reliable vertical mobility solutions
            across India. ISO Certified. Committed to excellence since inception.
          </p>
          <div className={styles.socials}>
            {[
              { href: "https://api.whatsapp.com/send/?phone=919642308332&text&type=phone_number&app_absent=0", icon: <Icons.WhatsApp />, label: "WhatsApp" },
              { href: "https://www.linkedin.com/company/alrise-elevators/", icon: <Icons.LinkedIn />, label: "LinkedIn" },
              { href: "https://www.facebook.com/share/1EHbBKXVhM/", icon: <Icons.Facebook />, label: "Facebook" },
            ].map(({ href, icon, label }, i) => (
              <motion.a
                key={label}
                href={href}
                className={styles.social}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.2, y: -5, color: "var(--color-gold)" }}
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Link groups */}
        {Object.entries(links).map(([group, items], gi) => (
          <motion.div
            key={group}
            className={styles.linkGroup}
            custom={gi + 1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <h4 className={styles.groupTitle}>{group}</h4>
            <ul className={styles.linkList}>
              {items.map((item, li) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0 }}
                  transition={{ delay: 0.2 + gi * 0.1 + li * 0.05, duration: 0.4 }}
                >
                  <button
                    className={styles.link}
                    onClick={() => {
                      const sectionMap: Record<string, string> = {
                        "About Us": "about",
                        "Why Choose Us": "why-us",
                        "Our Branches": "branches",
                        "Clients": "why-us",
                        "Elevator Maintenance": "services",
                        "Escalator Installation": "services",
                        "Travelator Installation": "services",
                        "Lift Installation": "services",
                        "Elevator Modifications": "services",
                        "Home Elevators": "products",
                        "Passenger Lift": "products",
                        "Hospital Lift": "products",
                        "Car Lift": "products",
                        "MRL Lift": "products",
                        "Hydraulic Elevators": "products",
                      };
                      const id = sectionMap[item] || "services";
                      scrollTo(id);
                    }}
                  >
                    {item}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* Contact */}
        <motion.div
          className={styles.linkGroup}
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <h4 className={styles.groupTitle}>Contact</h4>
          <div className={styles.contactList}>
            {[
              { href: "https://api.whatsapp.com/send/?phone=919642308332&text&type=phone_number&app_absent=0", icon: "📞", text: "+91 9642308332" },
              { href: "tel:+918886229900",            icon: "📞", text: "+91 8886229900" },
              { href: "mailto:alriseelevators@gmail.com", icon: "✉️", text: "alriseelevators@gmail.com" },
              { href: null,                            icon: "📍", text: "Hyderabad, Telangana" },
            ].map(({ href, icon, text }, i) =>
              href ? (
                <motion.a
                  key={text}
                  href={href}
                  className={styles.contactItem}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0 }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                  whileHover={{ color: "#c8a96e", x: 6 }}
                >
                  <span className={styles.contactIcon}>{icon}</span>{text}
                </motion.a>
              ) : (
                <motion.div
                  key={text}
                  className={styles.contactItem}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0 }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.4 }}
                >
                  <span className={styles.contactIcon}>{icon}</span>{text}
                </motion.div>
              )
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div
        className={styles.bottomBar}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <div className="container">
          <div className={styles.bottomInner}>
            <span className={styles.copy}>
              © {new Date().getFullYear()} Alrise Elevators. All rights reserved.
            </span>
            <motion.span
              className={styles.isoTag}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              🏅 ISO Certified — Quality Management System
            </motion.span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
