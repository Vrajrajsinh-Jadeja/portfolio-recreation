import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vrajrajsinh Jadeja — WordPress Developer",
  description: "Portfolio of Vrajrajsinh Jadeja — WordPress developer building responsive websites and digital experiences.",
  applicationName: "Vrajrajsinh Jadeja Portfolio",
};

export const viewport: Viewport = { themeColor: "#080808", width: "device-width", initialScale: 1 };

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
