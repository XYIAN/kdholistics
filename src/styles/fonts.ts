// The two typefaces of the site. To change one, swap the imported name for another Google font
// (https://fonts.google.com; spaces become underscores) here and in the import. Some need their weights named, as Almarai does.
import { Almarai, Libre_Baskerville } from "next/font/google";

/** All normal text. */
const text = Almarai({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-text" });
/** Headings and the "Holistic Kas" name in the menu. */
const display = Libre_Baskerville({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });

export const fontVariables = `${text.variable} ${display.variable}`;
