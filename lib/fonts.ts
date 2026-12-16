import { Titillium_Web } from "next/font/google";

/** Titillium Web is the typeface of the company logo. */
export const titillium = Titillium_Web({
  variable: "--font-titillium",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});
