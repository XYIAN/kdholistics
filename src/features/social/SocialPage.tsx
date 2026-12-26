"use client";

import { motion } from "framer-motion";
import { outsideLink } from "@/components/ButtonLink";
import { socialCopy, socialItems } from "@/content/social";
import "@/styles/_socialPage.scss";

const SocialPage = () => {
  return (
    <section className="social-page">
      <motion.div
        className="social-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="social-title">{socialCopy.title}</h1>
        <p className="social-subtitle">{socialCopy.subtitle}</p>
      </motion.div>
      <ul className="social-list">
        {socialItems.map((item, index) => (
          <motion.li
            key={index}
            className="social-item"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <a className="social-item-content" href={item.url} {...outsideLink(item.url)}>
              <i className={`${item.icon} social-item-icon`}></i>
              <div className="social-item-text">
                <h2 className="social-item-platform">{item.platform}</h2>
                {item.details && (
                  <p className="social-item-details">{item.details}</p>
                )}
              </div>
              <i className="pi pi-arrow-right social-item-arrow"></i>
            </a>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default SocialPage;
