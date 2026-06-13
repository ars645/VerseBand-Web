import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VerseBand | Daily Bread",
  description:
    "VerseBand shares a daily Bible verse, short reflection, and prayer when you tap your NFC bracelet.",
  applicationName: "VerseBand",
  keywords: ["VerseBand", "Bible verse", "daily devotional", "NFC bracelet", "Daily Bread"],
  openGraph: {
    title: "VerseBand | Faith at Your Fingertips",
    description: "A daily Bible verse, reflection, and prayer from your NFC-enabled bracelet.",
    siteName: "VerseBand",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "VerseBand | Daily Bread",
    description: "Faith at Your Fingertips"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050505"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
