import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "W07 | Opening Trend Dashboard",
  description: "Sub Query with Next.js, MySQL and Chart.js"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
