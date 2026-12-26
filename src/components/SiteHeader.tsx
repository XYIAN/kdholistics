"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import MenuLinks from "@/components/MenuLinks";
import ThemeButton from "@/components/ThemeButton";
import { homeCopy } from "@/content/home";

export default function SiteHeader() {
  // The browser's own dialog keeps the focus inside, closes on Escape and gives the focus back.
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.close();

  // A tablet turned on its side can become wide enough for the full menu.
  useEffect(() => {
    const wide = matchMedia("(min-width: 60rem)");
    const onWide = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  return (
    <header className="site-header">
      <div className="inside">
        <Link href="/" className="site-name">
          {homeCopy.title}
        </Link>
        <nav className="wide-menu" aria-label="Main">
          <MenuLinks />
        </nav>
        <ThemeButton />
        <button type="button" className="button-icon menu-button needs-script" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
          <i className="pi pi-bars" aria-hidden="true" />
          <span className="only-heard">Open menu</span>
        </button>
      </div>

      {/* A click on the dialog itself, not on what is in it, is a click on the backdrop. */}
      <dialog ref={menu} className="sheet" aria-label="Menu" onClick={(event) => event.target === event.currentTarget && closeMenu()}>
        <div>
          <div className="sheet-top">
            <Link href="/" className="site-name" onClick={closeMenu}>
              {homeCopy.title}
            </Link>
            <button type="button" className="button-icon" onClick={closeMenu}>
              <i className="pi pi-times" aria-hidden="true" />
              <span className="only-heard">Close menu</span>
            </button>
          </div>
          <p>{homeCopy.line2}</p>
          <nav aria-label="Menu">
            <MenuLinks onFollow={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  );
}
