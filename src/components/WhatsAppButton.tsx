"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const whatsappUrl = "https://api.whatsapp.com/send/?phone=919642308332&text&type=phone_number&app_absent=0";

  useEffect(() => {
    const handleScroll = () => {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        const rect = contactSection.getBoundingClientRect();
        // Visible if the top of the contact section is in the viewport
        const isNearContact = rect.top < window.innerHeight && rect.bottom > 0;
        setIsVisible(isNearContact);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={whatsappUrl}
          className={styles.button}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ scale: 0, opacity: 0, rotate: -45, y: 100 }}
          animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
          exit={{ scale: 0, opacity: 0, rotate: 45, y: 100 }}
          transition={{ 
            type: "spring", 
            stiffness: 260, 
            damping: 20,
            duration: 0.6 
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Contact us on WhatsApp"
        >
          <div className={styles.pulse} />
          <span className={styles.iconWrapper}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.222-4.032c1.503.893 3.129 1.364 4.791 1.365 5.385 0 9.766-4.381 9.769-9.766.002-2.61-1.014-5.059-2.861-6.908-1.847-1.847-4.296-2.863-6.905-2.864-5.388 0-9.767 4.381-9.77 9.766 0 1.762.471 3.478 1.363 5.011l-1.03 3.761 3.843-1.009zm11.431-7.006c-.3-.149-1.774-.875-2.048-.976-.276-.1-.476-.149-.676.149-.2.299-.775.976-.95.175s-.35-.249-.65-.399c-.3-.15-1.263-.465-2.403-1.481-.887-.791-1.487-1.769-1.662-2.068-.175-.299-.019-.461.13-.609.135-.133.3-.349.45-.523.15-.174.2-.299.3-.499.1-.199.05-.374-.025-.524-.075-.15-.676-1.628-.926-2.226-.24-.581-.48-.5-.66-.509-.17-.008-.364-.01-.559-.01-.195 0-.511.073-.779.373-.268.299-1.026 1.023-1.026 2.492s1.071 2.889 1.221 3.089c.15.199 2.107 3.217 5.105 4.512.714.308 1.271.492 1.706.631.715.227 1.365.195 1.879.118.572-.085 1.774-.725 2.024-1.423.25-.699.25-1.297.175-1.422-.075-.125-.275-.199-.575-.349z"/></svg>
          </span>
          <span className={styles.tooltip}>Chat with us</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
