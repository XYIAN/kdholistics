"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuItems } from "@/content/menu";
import { brandFont } from "@/styles/fonts";
import styles from "./Navigation.module.css";

const trimSlash = (path: string) => path.replace(/\/$/, "");

/** The menu entry for the page itself, or for the part of the site it belongs to. */
const currentFor = (path: string, pathname: string) => {
  if (trimSlash(pathname) === path) return "page" as const;
  return pathname.startsWith(`${path}/`) ? ("true" as const) : undefined;
};

const NavLinks = ({ onFollow }: { onFollow?: () => void }) => {
  const pathname = usePathname();
  return (
    <ul className={styles.links}>
      {menuItems.map(({ label, path }) => (
        <li key={path}>
          <Link href={path} className={styles.navLink} aria-current={currentFor(path, pathname)} onClick={onFollow}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  // The browser's own dialog keeps the focus inside, closes on Escape and gives the focus back.
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    // A phone turned on its side can become wide enough for the full menu.
    const wide = matchMedia("(min-width: 769px)");
    const onWide = () => wide.matches && menu.current?.close();
    window.addEventListener("scroll", onScroll, { passive: true });
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <Link href="/" className={`${styles.logo} ${brandFont.className}`}>
          Holistic Kas
        </Link>

        <nav className={styles.desktopMenu} aria-label="Main">
          <NavLinks />
        </nav>

        <button type="button" className={styles.menuButton} aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <i className="pi pi-bars" aria-hidden="true" />
          <span className={styles.heard}>Open menu</span>
        </button>
      </div>

      {/* A click on the dialog itself, not on what is in it, is a click on the backdrop. */}
      <dialog ref={menu} className={styles.sheet} aria-label="Menu" onClick={(event) => event.target === event.currentTarget && closeMenu()}>
        <div className={styles.sheetInside}>
          <div className={styles.sheetTop}>
            <Link href="/" className={`${styles.sheetTitle} ${brandFont.className}`} onClick={closeMenu}>
              Holistic Kas
            </Link>
            <button type="button" className={styles.closeButton} onClick={closeMenu}>
              <i className="pi pi-times" aria-hidden="true" />
              <span className={styles.heard}>Close menu</span>
            </button>
          </div>
          <p className={styles.sheetLine}>Nurturing Mind, Body, and Spirit</p>
          <nav aria-label="Menu">
            <NavLinks onFollow={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  );
}
