"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./About.module.css";
import { portfolioData } from "@/lib/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const { about, meta } = portfolioData;
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const statsInView = useInView(statsRef, { once: true, margin: "-50px" });

  // GSAP counter animation for stats
  useEffect(() => {
    if (!statsInView) return;
    const counters = statsRef.current?.querySelectorAll("[data-count]");
    counters?.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      if (isNaN(target)) return;
      gsap.fromTo(el, { innerText: 0 }, {
        innerText: target,
        duration: 1.8,
        ease: "power2.out",
        snap: { innerText: 1 },
        onUpdate() {
          const val = Math.round(parseFloat(el.innerText));
          el.innerText = el.dataset.suffix ? val + el.dataset.suffix : val;
        },
      });
    });
  }, [statsInView]);

  return (
    <section id="about" className={`section ${styles.about}`} ref={sectionRef}>
      <div className="gradient-blob blob-1" />
      <div className="gradient-blob blob-2" />

      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>About Me</h2>
          <p>Get to know the person behind the code</p>
          <div className="title-line" />
        </motion.div>

        <div className={styles.grid}>
          {/* Left — Profile Image */}
          <motion.div
            className={styles.imageWrap}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className={styles.imageFrame}>
              <div className={styles.imageBorder} />
              <div className={styles.imageInner}>
                <Image
                  src={meta.profileImage}
                  alt={meta.name}
                  width={400}
                  height={400}
                  className={styles.profileImg}
                  priority
                />
              </div>
              {/* Floating badges */}
              <motion.div
                className={`${styles.floatingBadge} ${styles.badge1}`}
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              >
                <span>⚡</span> React Dev
              </motion.div>
              <motion.div
                className={`${styles.floatingBadge} ${styles.badge2}`}
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              >
                <span>🌿</span> Open Source
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Info */}
          <motion.div
            className={styles.info}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h3 className={styles.infoTitle} variants={itemVariants}>
              I'm <span>{meta.name}</span>, {meta.title}
            </motion.h3>

            <motion.p className={styles.infoDesc} variants={itemVariants}>
              {about.description}
            </motion.p>

            {/* Highlights */}
            <motion.div className={styles.highlights} variants={itemVariants}>
              {about.highlights.map((h) => (
                <motion.span
                  key={h}
                  className={styles.highlight}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <span className={styles.highlightDot} />
                  {h}
                </motion.span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div className={styles.stats} ref={statsRef} variants={itemVariants}>
              {about.stats.map((stat) => {
                const numericVal = parseFloat(stat.value);
                const isNum = !isNaN(numericVal);
                return (
                  <div key={stat.label} className={styles.stat}>
                    <div className={styles.statValue}>
                      {isNum ? (
                        <>
                          <span data-count={numericVal} data-suffix={typeof stat.value === "string" && stat.value.includes("+") ? "+" : ""}>
                            {statsInView ? numericVal : 0}
                          </span>
                          {typeof stat.value === "string" && stat.value.includes("+") && !statsInView ? "+" : ""}
                        </>
                      ) : (
                        stat.value
                      )}
                    </div>
                    <div className={styles.statLabel}>{stat.label}</div>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants}>
              <a href={meta.resumeLink} download className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
