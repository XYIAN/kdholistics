"use client";

import { motion } from "framer-motion";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
// import Hero from "@/components/common/Hero";
// import HeroImage from "../../public/images/2.png";
// import EmailSignup from "@/features/home/EmailSignup";
// import MoonCirclesPreview from "@/features/home/MoonCirclesPreview";
// import MoonCircleScrollPreview from "@/features/home/MoonCircleScrollPreview";
import { homeCopy, homeServices } from "@/content/home";
import { siteImages } from "@/content/images";
import "@/styles/_homePage.scss";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { theme, commonStyles } from "@/styles/theme";
import styles from "./HomePage.module.css";

export default function Home() {
  const router = useRouter();

  const handleSchedule = () => {
    router.push("/contact");
  };

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative mb-8">
            <Image
              src={siteImages.logo}
              alt="Holistic Kas Icon"
              width={200}
              height={200}
              className="hero-image"
              priority
            />
          </div>
          <h1>{homeCopy.title}</h1>
          <p>{homeCopy.line1}</p>
          <p>{homeCopy.line2}</p>
          <Button
            label={homeCopy.heroButton}
            icon="pi pi-calendar-plus"
            className="p-button-rounded p-button-lg"
            style={{
              ...commonStyles.buttonBase,
              padding: theme.components.button.padding.large,
              fontSize: theme.components.button.fontSize.large,
            }}
            onClick={handleSchedule}
          />
        </motion.div>
      </section>

      <section className={styles.services}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionContent}
        >
          <h2>{homeCopy.servicesHeading}</h2>
          <div className={styles.serviceGrid}>
            {homeServices.map((service, index) => (
              <Card
                key={index}
                className={styles.serviceCard}
                pt={{
                  root: { className: styles.cardRoot },
                  content: { className: styles.cardContent },
                }}
              >
                <div className={styles.serviceIcon}>
                  <i className={service.icon}></i>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Button
                  label={homeCopy.learnMore}
                  text
                  className="mt-3"
                  onClick={() => router.push(`/services/${service.path}`)}
                  style={{
                    color: theme.colors.primary.text,
                    fontSize: theme.typography.fontSizes.sm,
                  }}
                />
              </Card>
            ))}
          </div>
        </motion.div>
      </section>

      <section className={styles.about}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionContent}
        >
          <h2>{homeCopy.aboutHeading}</h2>
          <p>{homeCopy.aboutText}</p>
          <Button
            label={homeCopy.aboutButton}
            outlined
            className="mt-4"
            onClick={() => router.push("/about")}
            style={{
              ...commonStyles.buttonBase,
              background: "transparent",
              border: `2px solid ${theme.colors.primary.main}`,
              color: theme.colors.primary.text,
            }}
          />
        </motion.div>
      </section>

      <section className={styles.contact}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className={styles.sectionContent}
        >
          <h2>{homeCopy.connectHeading}</h2>
          <p>{homeCopy.connectText}</p>
          <Button
            label={homeCopy.connectButton}
            className="mt-4"
            onClick={() => router.push("/contact")}
            style={{
              ...commonStyles.buttonBase,
              background: theme.colors.gradients.button,
            }}
          />
        </motion.div>
      </section>

      <div className="animated-background"></div>
      {/* <Hero
        title="Welcome to Holistic Kas"
        description="A space for personal and spiritual growth through holistic healing, education, and community."
        ctaLabel="Join the Journey"
        ctaIcon="pi pi-heart"
        imageSrc={HeroImage.src}
        imageAlt="Kas Profile"
        onCtaClick={() => handleNavigateClick("social")}
      /> */}
      {/* <EmailSignup /> */}
      {/* <MoonCirclesPreview />
      <MoonCircleScrollPreview /> */}
    </main>
  );
}
