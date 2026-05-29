"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { contactInfo } from "@/data/content";
import styles from "./Contact.module.css";

type FormData = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

const serviceOptions = [
  "Elevator Maintenance",
  "Escalator Installation",
  "Travelator Installation",
  "Lift Installation",
  "Elevator Modifications",
  "AMC / Annual Contract",
  "General Inquiry",
];

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "", email: "", phone: "", service: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <span className="overline">Get In Touch</span>
          <div className="gold-line" />
          <h2 className="heading-lg">Contact Us</h2>
          <p className="body-lg" style={{ maxWidth: 480, margin: "0 auto" }}>
            Have an inquiry or need a quote? We&apos;d love to hear from you.
            Our team typically responds within a few hours.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {/* Info panel */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>Get a Quote</h3>
              <p className={styles.infoSub}>Speak directly with our experts</p>

              <div className={styles.infoItems}>
                <a href={`tel:${contactInfo.phone1.replace(/\s/g, "")}`} className={styles.infoItem}>
                  <span className={styles.infoIcon}>📞</span>
                  <div>
                    <span className={styles.infoLabel}>Primary</span>
                    <span className={styles.infoValue}>{contactInfo.phone1}</span>
                  </div>
                </a>
                <a href={`tel:${contactInfo.phone2.replace(/\s/g, "")}`} className={styles.infoItem}>
                  <span className={styles.infoIcon}>📞</span>
                  <div>
                    <span className={styles.infoLabel}>Secondary</span>
                    <span className={styles.infoValue}>{contactInfo.phone2}</span>
                  </div>
                </a>
                <a href={`mailto:${contactInfo.email}`} className={styles.infoItem}>
                  <span className={styles.infoIcon}>✉️</span>
                  <div>
                    <span className={styles.infoLabel}>Email</span>
                    <span className={styles.infoValue}>{contactInfo.email}</span>
                  </div>
                </a>
                <div className={styles.infoItem}>
                  <span className={styles.infoIcon}>📍</span>
                  <div>
                    <span className={styles.infoLabel}>Headquarters</span>
                    <span className={styles.infoValue}>{contactInfo.address}</span>
                  </div>
                </div>
              </div>

              {/* Operating hours */}
              <div className={styles.hours}>
                <span className={styles.hoursTitle}>Operating Hours</span>
                <div className={styles.hoursRow}>
                  <span>Mon — Sat</span>
                  <span className={styles.hoursTime}>9:00 AM — 7:00 PM</span>
                </div>
                <div className={styles.hoursRow}>
                  <span>Emergency</span>
                  <span className={`${styles.hoursTime} ${styles.hoursGold}`}>24 / 7</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className={styles.formWrap}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {submitted ? (
              <div className={styles.successBox}>
                <span className={styles.successIcon}>✅</span>
                <h3 className={styles.successTitle}>Thank You!</h3>
                <p className={styles.successMsg}>
                  Your inquiry has been submitted. Our team will reach out
                  to you shortly at <strong>{form.email || form.phone}</strong>.
                </p>
                <button
                  className="btn-primary"
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
                >
                  Send Another →
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} id="contact-form">
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label htmlFor="name" className={styles.label}>Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="phone" className={styles.label}>Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="service" className={styles.label}>Service Required *</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    <option value="">Select a service...</option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={styles.label}>Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project, building type, location, and any specific requirements..."
                    value={form.message}
                    onChange={handleChange}
                    className={styles.textarea}
                  />
                </div>

                <button
                  type="submit"
                  id="contact-submit"
                  className={`btn-primary ${styles.submitBtn}`}
                  disabled={loading}
                >
                  {loading ? (
                    <><span className={styles.spinner} /> Sending...</>
                  ) : (
                    <>Send Inquiry →</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
