// The two typefaces of the site. To change one, swap the imported name for another Google font
// (https://fonts.google.com; spaces become underscores) here and in the import. Nothing else changes.
import { Inter, Playfair_Display } from "next/font/google";

/** All normal text and page headings. */
export const bodyFont = Inter({ subsets: ["latin"] });

/** The "Holistic Kas" name in the menu. */
export const brandFont = Playfair_Display({ subsets: ["latin"], display: "swap" });
