"use client";
import { motion } from "framer-motion";
import styles from "./Footer.module.css";
import { portfolioData } from "@/lib/portfolioData";

export default function Footer() {
  const { meta, contact } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.topLine} />

      <div className="container">
        <div className={styles.inner}>
          {/* Logo */}
          <motion.div className={styles.logo} whileHover={{ scale: 1.05 }}>
            <span className={styles.logoBracket}>&lt;</span>
            {meta.name}
            <span className={styles.logoBracket}> /&gt;</span>
          </motion.div>

          {/* Tagline */}
          <p className={styles.tagline}>{meta.tagline}</p>

          {/* Socials */}
          <div className={styles.socials}>
            {[
              { name: "GitHub", href: contact.socials.github },
              { name: "LinkedIn", href: contact.socials.linkedin },
              { name: "Twitter", href: contact.socials.twitter },
            ].map(({ name, href }) => (
              <motion.a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.social}
                whileHover={{ y: -3 }}
              >
                {name}
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className={styles.copy}>
            © {year} {meta.name}. Built with 💜 using Next.js & Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
