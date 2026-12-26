"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import ButtonLink, { ButtonLook, outsideLink } from "@/components/ButtonLink";
import { contactCopy, contactLinks } from "@/content/contact";
import "@/styles/_contactPage.scss";
import { theme } from "@/styles/theme";
import Script from "next/script";
import { Suspense } from "react";

const ContactContent = () => {
  return (
    <div className="contact-container">
      <div className="animated-background"></div>

      <motion.section
        className="contact-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{contactCopy.title}</h1>
        <p>{contactCopy.intro}</p>
        <ButtonLink
          label={contactCopy.socialLinksButton}
          icon="pi pi-share-alt"
          className="p-button-text"
          href="/links"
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
            <a href={contact.link} {...outsideLink(contact.link)}>
            <Card className="contact-card">
              <div className="card-content">
                <div
                  className="icon-circle"
                  style={{ backgroundColor: contact.color }}
                >
                  <i className={contact.icon}></i>
                </div>
                <h2>{contact.title}</h2>
                <p>{contact.description}</p>
                <ButtonLook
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
            </a>
          </motion.div>
        ))}
      </motion.section>
    </div>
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
