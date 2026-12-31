"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MenuLinks from "@/components/MenuLinks";
import ThemeButton from "@/components/ThemeButton";
import { controls, siteName } from "@/content/every-page";
import { menuItems } from "@/content/menu";

export default function SiteHeader() {
  const pathname = usePathname();
  // The page the menu was opened on. Leaving that page closes it, also with the browser's Back button.
  const [openOn, setOpenOn] = useState<string>();
  if (openOn && openOn !== pathname) setOpenOn(undefined);
  const open = openOn === pathname;
  const close = () => setOpenOn(undefined);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const entries = menu.current;
    // The page behind the menu cannot be scrolled, read out or reached with the keyboard.
    const behind = document.querySelectorAll<HTMLElement>(".skip-link, main, .site-footer");
    behind.forEach((part) => (part.inert = true));
    document.documentElement.classList.add("menu-open");
    entries?.querySelector("a")?.focus();

    const onKey = ({ key }: KeyboardEvent) => {
      if (key !== "Escape") return;
      close();
      button.current?.focus();
    };
    // A tablet turned on its side can become wide enough for the menu in the header.
    const wide = matchMedia("(min-width: 50rem)");
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      behind.forEach((part) => (part.inert = false));
      // Escape has given the focus back to the button. Otherwise reading goes on with the page.
      if (entries?.contains(document.activeElement)) document.getElementById("content")?.focus({ preventScroll: true });
      document.documentElement.classList.remove("menu-open");
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="inside">
        <Link href="/" className="site-name" onClick={close}>
          {siteName}
        </Link>
        <nav className="wide-menu" aria-label="Main">
          <MenuLinks items={menuItems} />
        </nav>
        <ThemeButton />
        <button
          ref={button}
          type="button"
          className="menu-button needs-script"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenOn(open ? undefined : pathname)}
        >
          <span className="line" />
          <span className="line" />
          <span className="only-heard">{controls.menu}</span>
        </button>
      </div>
      <nav ref={menu} id="menu" className={`full-menu ${open ? "is-open" : ""}`} aria-label="Menu">
        <MenuLinks items={menuItems} onFollow={close} />
      </nav>
    </header>
  );
}
