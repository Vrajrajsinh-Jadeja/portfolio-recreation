import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vraj Jadeja — Digital Designer & WordPress Developer",
  description: "A thoughtful digital portfolio exploring design, development and interactive experiences.",
  applicationName: "Vraj Jadeja Portfolio",
};

export const viewport: Viewport = { themeColor: "#11110f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
