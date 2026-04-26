"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./Experience.module.css";
import { portfolioData } from "@/lib/portfolioData";

export default function Experience() {
  const { experience } = portfolioData;
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="experience" className={`section ${styles.experienceSection}`} ref={sectionRef}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>Experience</h2>
          <p>My professional journey</p>
          <div className="title-line" />
        </motion.div>

        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <motion.div
              key={i}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6, ease: "easeOut" }}
            >
              {/* Line & Dot */}
              <div className={styles.timelineLine}>
                <motion.div
                  className={styles.dot}
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: i * 0.2 + 0.3, type: "spring", stiffness: 300 }}
                />
              </div>

              {/* Card */}
              <motion.div
                className={styles.expCard}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <div className={styles.expHeader}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <span className={styles.company}>{exp.company}</span>
                  </div>
                  <span className={styles.duration}>{exp.duration}</span>
                </div>
                <p className={styles.desc}>{exp.description}</p>

                {/* Status chip */}
                {exp.duration.includes("Present") && (
                  <div className={styles.currentBadge}>
                    <span className={styles.pulseDot} />
                    Currently working
                  </div>
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
