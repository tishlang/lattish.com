import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./theme-override.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lattish.com"),
  openGraph: {
    type: "website",
    siteName: "Lattish",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Lattish, hooks and DOM for compiled Tish apps" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  title: "Lattish - Runtime for Tish JSX",
  description:
    "Lattish runtime for Tish JSX — hooks + DOM helpers for compiled Tish apps. useState, createRoot, h, Fragment, and more.",
};

export const viewport: Viewport = {
  themeColor: "#0f1117",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${jetbrainsMono.variable}`}>
      <body className="font-mono antialiased" suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
