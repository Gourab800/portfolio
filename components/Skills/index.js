"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./Skills.module.css";
import { portfolioData } from "@/lib/portfolioData";

const ICONS = {
  HTML: "🌐",
  CSS: "🎨",
  JavaScript: "⚡",
  React: "⚛️",
  "Node.js": "🟢",
  "Express.js": "🚀",
  MongoDB: "🍃",
};

export default function Skills() {
  const { skills } = portfolioData;
  const [activeCategory, setActiveCategory] = useState(skills[0].category);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const activeSkills = skills.find((s) => s.category === activeCategory)?.items || [];

  return (
    <section id="skills" className={`section ${styles.skillsSection}`} ref={sectionRef}>
      <div className={styles.bgGlow} />

      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2>My Skills</h2>
          <p>Technologies I work with daily</p>
          <div className="title-line" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className={styles.tabs}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {skills.map((cat) => (
            <button
              key={cat.category}
              className={`${styles.tab} ${activeCategory === cat.category ? styles.tabActive : ""}`}
              onClick={() => setActiveCategory(cat.category)}
            >
              {cat.category === "Frontend" ? "🎨" : "⚙️"} {cat.category}
            </button>
          ))}
        </motion.div>

        {/* Skill Bars */}
        <motion.div
          className={styles.skillsGrid}
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {activeSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className={styles.skillCard}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className={styles.skillHeader}>
                <div className={styles.skillName}>
                  <span className={styles.skillIcon}>{ICONS[skill.name] || "💡"}</span>
                  {skill.name}
                </div>
                <span className={styles.skillLevel}>{skill.level}%</span>
              </div>

              <div className={styles.barBg}>
                <motion.div
                  className={styles.barFill}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                />
                <motion.div
                  className={styles.barGlow}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Tech Chips */}
        <motion.div
          className={styles.techCloud}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          {skills.flatMap((cat) =>
            cat.items.map((s) => (
              <motion.span
                key={s.name}
                className={styles.techChip}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                {ICONS[s.name] || "💡"} {s.name}
              </motion.span>
            ))
          )}
        </motion.div>
      </div>
    </section>
  );
}
