"use client";

import { motion } from "framer-motion";
import {
  title,
  tagline,
  cards,
  commitmentHeading,
  commitment,
  ethicsHeading,
  ethicsItems,
} from "@/content/credentials";
import "@/styles/_credentialsPage.scss";

const CredentialsPage = () => {
  return (
    <main className="credentials-container">
      <motion.section
        className="credentials-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{title}</h1>
        <p>{tagline}</p>
      </motion.section>

      <motion.div
        className="credentials-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.div
          className="credential-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2>{cards[0].title}</h2>
          <ul>
            {cards[0].items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="credential-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h2>{cards[1].title}</h2>
          <ul>
            {cards[1].items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="credential-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2>{cards[2].title}</h2>
          <ul>
            {cards[2].items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="credential-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h2>{cards[3].title}</h2>
          <ul>
            {cards[3].items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      <motion.section
        className="commitment-section"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>{commitmentHeading}</h2>
        <p>{commitment[0]}</p>
        <p>{commitment[1]}</p>
      </motion.section>

      <motion.section
        className="ethics-section"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>{ethicsHeading}</h2>
        <ul>
          {ethicsItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </motion.section>
    </main>
  );
};

export default CredentialsPage;
