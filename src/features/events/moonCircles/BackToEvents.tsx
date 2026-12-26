"use client";

import ButtonLink from "@/components/ButtonLink";
import { motion } from "framer-motion";

const BackIconButton = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ButtonLink
        icon="pi pi-arrow-left"
        href="/events"
        className="back-button"
        aria-label="Back to Events"
      />
    </motion.div>
  );
};

export default BackIconButton;
