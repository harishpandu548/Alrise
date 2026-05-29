"use client";

import { useState, useEffect } from "react";
import Navbar               from "@/components/Navbar";
import HeroScrollytelling   from "@/components/HeroScrollytelling";
import About                from "@/components/About";
import OurServices          from "@/components/OurServices";
import Products             from "@/components/Products";
import WhyUs                from "@/components/WhyUs";
import Clients              from "@/components/Clients";
import Branches             from "@/components/Branches";
import Contact              from "@/components/Contact";
import Footer               from "@/components/Footer";
import WhatsAppButton       from "@/components/WhatsAppButton";
import styles               from "./page.module.css";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className={styles.main}>
      <div id="home" style={{ position: "absolute", top: 0, left: 0 }} />
      <Navbar isPageLoaded={isLoaded} />

      {/* 1 ─ HERO */}
      <HeroScrollytelling onLoaded={() => setIsLoaded(true)} />

      {/* 2 ─ ABOUT */}
      <About />

      {/* 2.5 ─ OUR SERVICES */}
      <OurServices />

      {/* 3 ─ PRODUCTS */}
      <Products />

      {/* 4 ─ WHY CHOOSE ALRISE */}
      <WhyUs />

      {/* 5 ─ HAPPY CLIENTS */}
      <Clients />

      {/* 6 ─ OUR PRESENCE */}
      <Branches />

      {/* 7 ─ CONTACT */}
      <Contact />

      {/* 8 ─ FOOTER */}
      <WhatsAppButton />
      <Footer />
    </main>
  );
}
