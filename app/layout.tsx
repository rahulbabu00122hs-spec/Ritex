import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Ritex – Free Online Tools", template: "%s | Ritex" },
  description: "Free online calculators, converters and productivity tools. Fast, simple and mobile friendly.",
  metadataBase: new URL("https://ritex-rust.vercel.app"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { title: "Ritex – Free Online Tools", description: "Useful free online tools in one place.", url: "https://ritex-rust.vercel.app", siteName: "Ritex", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}