import Link from "next/link";
import { homeCopy } from "@/content/home";
import { menuItems } from "@/content/menu";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        {homeCopy.title}. {homeCopy.line2}.
      </p>
      <nav aria-label="Footer">
        <ul className={styles.links}>
          {menuItems.map(({ label, path }) => (
            <li key={path}>
              <Link href={path}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
