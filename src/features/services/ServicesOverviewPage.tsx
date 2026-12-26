"use client";

import { motion } from "framer-motion";
import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { useRouter } from "next/navigation";
import { theme } from "@/styles/theme";
import { servicesOverview } from "@/content/services-overview";
import "@/styles/_servicesPage.scss";

export default function ServicesPage() {
  const router = useRouter();

  return (
    <main className="services-container">
      <div className="animated-background"></div>

      <motion.section
        className="services-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>{servicesOverview.title}</h1>
        <p>{servicesOverview.tagline}</p>
      </motion.section>

      <section className="services-grid">
        {servicesOverview.items.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="service-card">
              <div className="service-icon">
                <i className={service.icon}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <Button
                label={servicesOverview.learnMore}
                text
                className="mt-3"
                style={{
                  color: theme.colors.primary.text,
                  fontSize: theme.typography.fontSizes.sm,
                }}
                onClick={() => router.push(`/services/${service.path}`)}
              />
            </Card>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
