// The two typefaces of the site. To change one, swap the imported name for another Google font
// (https://fonts.google.com; spaces become underscores) here and in the import. Nothing else changes.
import { Inter, Playfair_Display } from "next/font/google";

/** All normal text. */
const text = Inter({ subsets: ["latin"], variable: "--font-text" });
/** Headings and the "Holistic Kas" name in the menu. */
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const fontVariables = `${text.variable} ${display.variable}`;
