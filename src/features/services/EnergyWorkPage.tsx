"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { energyWork } from "@/content/services";
import { siteImages } from "@/content/images";
import "@/styles/_servicePage.scss";

const content = energyWork;

export default function EnergyWorkPage() {
  const router = useRouter();
  const bookButton = (
    <Button
      label={content.ctaButton}
      icon="pi pi-calendar"
      onClick={() => router.push("/contact")}
      className="p-button-lg"
    />
  );

  return (
    <main className="service-page" style={{ background: "transparent" }}>
      <div className="bg-overlay"></div>
      <Image
        src={siteImages.background}
        alt="Background"
        fill
        className="background-image"
        priority
      />

      <motion.div
        className="content-wrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ background: "transparent" }}
      >
        <div className="service-header">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {content.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {content.tagline}
          </motion.p>
        </div>

        <div className="service-content">
          <motion.section
            className="intro-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-6">{content.aboutHeading}</h2>
              <p className="text-lg leading-relaxed">{content.description}</p>
            </Card>
          </motion.section>

          <motion.section
            className="approaches-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h2>{content.approachesHeading}</h2>
            <div className="approaches-grid">
              {content.approaches.map((approach, index) => (
                <motion.div
                  key={approach.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                >
                  <Card className="approach-card">
                    <div className="approach-content">
                      <i className={approach.icon}></i>
                      <h3>{approach.title}</h3>
                      <p>{approach.description}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            className="benefits-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Card className="p-8 mb-8">
              <h2 className="text-2xl font-semibold mb-6">Benefits</h2>
              <div className="benefits-grid">
                {content.benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    className="benefit-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  >
                    <i className="pi pi-check-circle mr-4"></i>
                    <span className="text-lg">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.section>

          <motion.section
            className="cta-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            {content.ctaHeading || content.ctaText ? (
              <Card>
                {content.ctaHeading && <h2>{content.ctaHeading}</h2>}
                {content.ctaText && <p>{content.ctaText}</p>}
                {bookButton}
              </Card>
            ) : (
              bookButton
            )}
          </motion.section>
        </div>
      </motion.div>
    </main>
  );
}
