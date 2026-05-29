"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Branches", href: "#branches" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  isPageLoaded?: boolean;
}

export default function Navbar({ isPageLoaded }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      if (window.scrollY < 100) {
        setActiveSection("home");
      }
    };
    handleScroll(); // Initial check
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && window.scrollY >= 100) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [mounted]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    
    // Dispatch custom event to tell scroll-locking components to disengage
    window.dispatchEvent(new CustomEvent("disengage-scroll-lock"));

    if (href === "#home") {
      window.dispatchEvent(new CustomEvent("reset-hero"));
    }

    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Avoid hydration mismatch by rendering a consistent initial state
  const isNavbarScrolled = mounted && scrolled;

  return (
    <header className={`${styles.navbar} ${isNavbarScrolled ? styles.scrolled : ""} ${!isPageLoaded ? styles.hidden : ""}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="#home" className={styles.logo} onClick={() => handleLinkClick("#home")}>
          <div className={styles.logoInner}>
            {isPageLoaded && (
              <motion.div 
                layoutId="main-logo-shared"
                className={styles.logoImageWrap}
                transition={{ 
                  type: "spring",
                  stiffness: 60,
                  damping: 18,
                  mass: 1.2
                }}
              >
                <Image 
                  src="/images/alrise-logo/l (1).png" 
                  alt="Alrise Elevators Logo" 
                  width={55}
                  height={55}
                  className={styles.logoImage} 
                  style={{ objectFit: "contain" }}
                />
              </motion.div>
            )}
            {isPageLoaded && (
              <motion.span 
                layoutId="main-text-shared"
                className={styles.logoText}
                transition={{ 
                  type: "spring",
                  stiffness: 60,
                  damping: 18,
                  mass: 1.2
                }}
              >
                ALRISE
              </motion.span>
            )}
          </div>
        </Link>

        {/* Desktop Nav */}
        <motion.nav 
          className={styles.nav}
          initial={{ opacity: 0 }}
          animate={{ opacity: isPageLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {navLinks.map(({ label, href }) => (
            <button
              key={label}
              id={`nav-${label.toLowerCase().replace(" ", "-")}`}
              className={`${styles.navLink} ${activeSection === href.slice(1) ? styles.active : ""}`}
              onClick={() => handleLinkClick(href)}
            >
              {label}
            </button>
          ))}
        </motion.nav>

        {/* CTA */}
        <motion.a 
          href="https://api.whatsapp.com/send/?phone=919642308332&text&type=phone_number&app_absent=0" 
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
          initial={{ opacity: 0 }}
          animate={{ opacity: isPageLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          onClick={() => window.dispatchEvent(new CustomEvent("disengage-scroll-lock"))}
        >
          <span className={styles.ctaIcon}>📞</span>
          +91 96423 08332
        </motion.a>

        {/* Hamburger */}
        <motion.button
          id="nav-mobile-toggle"
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: isPageLoaded ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <span /><span /><span />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ""}`}>
        {navLinks.map(({ label, href }) => (
          <button
            key={label}
            className={styles.mobileLink}
            onClick={() => handleLinkClick(href)}
          >
            {label}
          </button>
        ))}
        <a href="tel:+919642308332" className={`${styles.cta} ${styles.mobileCta}`}>
          📞 +91 96423 08332
        </a>
      </div>
    </header>
  );
}
