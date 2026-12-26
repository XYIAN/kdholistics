"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuItems } from "@/content/menu";

const trimSlash = (path: string) => path.replace(/\/$/, "");

/** The menu entry for the page itself, or for the part of the site it belongs to. */
const currentFor = (path: string, pathname: string) => {
  if (trimSlash(pathname) === path) return "page" as const;
  return pathname.startsWith(`${path}/`) ? ("true" as const) : undefined;
};

export default function MenuLinks({ onFollow }: { onFollow?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="menu-links">
      {menuItems.map(({ label, path }) => (
        <li key={path}>
          <Link href={path} aria-current={currentFor(path, pathname)} onClick={onFollow}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
