import { motion } from "framer-motion";
import styles from "./HighlightCards.module.css";

const Highlights = [
  {
    title: "Predict Before It’s Too Late",
    desc: "Forecast diseases years before they happen.",
  },
  {
    title: "Your Health, Your Baseline",
    desc: "Personalized insights, not generic standards.",
  },
  {
    title: "One Life. One Timeline.",
    desc: "All your health data in one place.",
  },
  {
    title: "From Detection to Prevention",
    desc: "Shift from reactive care to proactive health.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // delay between cards
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function HighlightCards() {
  return (
    <section className={styles.section}>
      <motion.div
        className={styles.container}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {Highlights.map((highlight, index) => {
          return (
            <motion.div
              key={index}
              className={styles.card}
              variants={cardVariants}
            >
              <h3>{highlight.title}</h3>
              <p>{highlight.desc}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}