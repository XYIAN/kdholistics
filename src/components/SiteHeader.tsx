"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MenuLinks from "@/components/MenuLinks";
import ThemeButton from "@/components/ThemeButton";
import { controls, siteLine, siteName } from "@/content/every-page";

export default function SiteHeader() {
  // The browser's own dialog keeps the focus inside, closes on Escape and gives the focus back.
  const menu = useRef<HTMLDialogElement>(null);
  const closeMenu = () => menu.current?.open && menu.current.close();

  // Browsers from before 2022 have no such dialog. They go to the same menu at the end of the page.
  const openMenu = () => {
    if (typeof menu.current?.showModal === "function") menu.current.showModal();
    else document.getElementById("footer-menu")?.scrollIntoView();
  };

  // The browser's Back button changes the page without a click in the menu.
  const pathname = usePathname();
  useEffect(() => {
    if (menu.current?.open) menu.current.close();
  }, [pathname]);

  // A tablet turned on its side can become wide enough for the full menu.
  useEffect(() => {
    const wide = matchMedia("(min-width: 60rem)");
    const onWide = () => wide.matches && menu.current?.open && menu.current.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  return (
    <header className="site-header">
      <div className="inside">
        <Link href="/" className="site-name">
          {siteName}
        </Link>
        <nav className="wide-menu" aria-label="Main">
          <MenuLinks />
        </nav>
        <ThemeButton />
        <button type="button" className="button-icon menu-button needs-script" aria-haspopup="dialog" onClick={openMenu}>
          <i className="pi pi-bars" aria-hidden="true" />
          <span className="only-heard">{controls.openMenu}</span>
        </button>
      </div>

      {/* A click on the dialog itself, not on what is in it, is a click on the backdrop. Keys have Escape and the Close button. */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog ref={menu} className="sheet" aria-label="Menu" onClick={(event) => event.target === event.currentTarget && closeMenu()}>
        <div>
          <div className="sheet-top">
            <Link href="/" className="site-name" onClick={closeMenu}>
              {siteName}
            </Link>
            <button type="button" className="button-icon" onClick={closeMenu}>
              <i className="pi pi-times" aria-hidden="true" />
              <span className="only-heard">{controls.closeMenu}</span>
            </button>
          </div>
          <p>{siteLine}</p>
          <nav aria-label="Menu">
            <MenuLinks onFollow={closeMenu} />
          </nav>
        </div>
      </dialog>
    </header>
  );
}
