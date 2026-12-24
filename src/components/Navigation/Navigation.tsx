"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "primereact/button";
import { Sidebar } from "primereact/sidebar";
import { Image } from "primereact/image";
import { classNames } from "primereact/utils";
import { menuItems } from "@/content/menu";
import { brandFont } from "@/styles/fonts";
import styles from "./Navigation.module.css";
import { siteImages } from "@/content/images";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setShowSidebar(false);
    router.push(path);
  };

  const renderNavLinks = () => (
    <>
      {menuItems
        .filter((item) => item.path !== pathname)
        .map((item) => (
          <button
            key={item.path}
            onClick={() => handleNavClick(item.path)}
            className={styles.navLink}
          >
            {item.label}
          </button>
        ))}
    </>
  );

  return (
    <nav className={classNames(styles.nav, { [styles.scrolled]: isScrolled })}>
      <div className={styles.container}>
        <button
          onClick={() => handleNavClick("/")}
          className={classNames(styles.logo, brandFont.className)}
        >
          Holistic Kas
        </button>

        <div className={styles.desktopMenu}>
          {renderNavLinks()}
        </div>

        <Button
          icon="pi pi-bars"
          className={styles.menuButton}
          onClick={() => setShowSidebar(true)}
          text
          rounded
        />

        <Sidebar
          visible={showSidebar}
          onHide={() => setShowSidebar(false)}
          className={styles.sidebar}
          position="right"
          showCloseIcon={false}
          modal={true}
        >
          <div className={styles.sidebarBackground}>
            <Image
              src={siteImages.background}
              alt="Sidebar Background"
              width="100%"
              height="100%"
              imageClassName={styles.backgroundImage}
            />
          </div>
          <div className={styles.sidebarOverlay} />

          <div className={styles.sidebarHeader}>
            <div className={styles.headerContent}>
              <div
                className={classNames(styles.headerTitle, brandFont.className)}
                onClick={() => handleNavClick("/")}
              >
                <h1>Holistic Kas</h1>
                <p>Nurturing Mind, Body, and Spirit</p>
              </div>
              <Button
                icon="pi pi-times"
                onClick={() => setShowSidebar(false)}
                text
                rounded
                className={styles.closeButton}
              />
            </div>
          </div>

          <div className={styles.sidebarContent}>
            <div className={styles.sidebarLinks}>
              {renderNavLinks()}
            </div>
          </div>
        </Sidebar>
      </div>
    </nav>
  );
};

export default Navigation;
