"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { contactCopy, contactLinks } from "@/content/contact";
import "@/styles/_contactPage.scss";
import { theme } from "@/styles/theme";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

const ContactContent = () => {
  const router = useRouter();

  const handleContactClick = (link: string) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="contact-container">
      <div className="animated-background"></div>

      <motion.section
        className="contact-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{contactCopy.title}</h1>
        <p>{contactCopy.intro}</p>
        <Button
          label={contactCopy.socialLinksButton}
          icon="pi pi-share-alt"
          className="p-button-text"
          onClick={() => router.push("/links")}
          style={{
            color: theme.colors.primary.text,
            marginTop: theme.spacing.md,
          }}
        />
      </motion.section>

      <motion.section
        className="calendly-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card className="calendly-card">
          <div
            className="calendly-inline-widget"
            data-url={contactCopy.calendlyUrl}
            style={{ minWidth: "320px", height: "700px" }}
          />
          <Script
            type="text/javascript"
            src="https://assets.calendly.com/assets/external/widget.js"
            async
          />
        </Card>
      </motion.section>

      <motion.section
        className="contact-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        {contactLinks.map((contact, index) => (
          <motion.div
            key={contact.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card
              className="contact-card"
              onClick={() => handleContactClick(contact.link)}
            >
              <div className="card-content">
                <div
                  className="icon-circle"
                  style={{ backgroundColor: contact.color }}
                >
                  <i className={contact.icon}></i>
                </div>
                <h2>{contact.title}</h2>
                <p>{contact.description}</p>
                <Button
                  label={`Visit ${contact.title}`}
                  icon={`${contact.icon}`}
                  className="p-button-text"
                  style={{
                    color: contact.color,
                    fontSize: theme.typography.fontSizes.sm,
                  }}
                />
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.section>
    </main>
  );
};

const ContactPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactContent />
    </Suspense>
  );
};

export default ContactPage;
