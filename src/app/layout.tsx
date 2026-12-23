import type { Metadata } from "next";
import { Geist, Source_Serif_4 } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const sans = Geist({
  variable: "--font-sans-loaded",
  subsets: ["latin"],
});

const serif = Source_Serif_4({
  variable: "--font-serif-loaded",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} | ${site.role}`,
  description: site.metaDescription,
  openGraph: {
    title: site.name,
    description: site.metaDescription,
    type: "website",
  },
};

/**
 * Runs before the first paint so there is no flash of the wrong theme.
 * It marks the page as "js" (enables scroll reveals) and applies the visitor's
 * saved theme choice, or site.defaultTheme (src/data/site.ts) on a first visit.
 */
const themeScript = `
document.documentElement.classList.add("js");
var t = ${JSON.stringify(site.defaultTheme)};
try {
  var saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") t = saved;
} catch (e) {}
if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
