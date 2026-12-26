"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { outsideLink } from "@/components/ButtonLink";

interface MenuLinksProps {
  items: { label: string; path: string }[];
  onFollow?: () => void;
}

const trimSlash = (path: string) => path.replace(/\/$/, "");

/** The menu entry for the page itself, or for the part of the site it belongs to. */
const currentFor = (path: string, pathname: string) => {
  if (trimSlash(pathname) === path) return "page" as const;
  return pathname.startsWith(`${path}/`) ? ("true" as const) : undefined;
};

export default function MenuLinks({ items, onFollow }: MenuLinksProps) {
  const pathname = usePathname();
  return (
    <ul className="menu-links">
      {items.map(({ label, path }) => (
        <li key={path}>
          <Link href={path} aria-current={currentFor(path, pathname)} onClick={onFollow} {...outsideLink(path)}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
