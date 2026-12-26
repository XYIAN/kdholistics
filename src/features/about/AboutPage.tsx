"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import Image from "next/image";
import { aboutCopy, aboutSections } from "@/content/about";
import { siteImages } from "@/content/images";
import "@/styles/_aboutPage.scss";

const AboutPage = () => {
  return (
    <main className="about-container">
      <motion.section
        className="about-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{aboutCopy.title}</h1>
        <p>{aboutCopy.tagline}</p>
      </motion.section>

      <section className="about-content">
        <motion.div
          className="profile-section"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="profile-card">
            <div className="profile-image-wrapper">
              <Image
                src={siteImages.about}
                alt="Holistic Kas Background"
                width={300}
                height={300}
                className="profile-image"
              />
            </div>
          </Card>
        </motion.div>

        <div className="sections-grid">
          {aboutSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="section-card">
                <div className="section-content">
                  <div
                    className="icon-circle"
                    style={{ backgroundColor: section.color }}
                  >
                    <i className={section.icon}></i>
                  </div>
                  <h2>{section.title}</h2>
                  <p>{section.content}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
