import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "RefRetouch | Tuning-free Personalized Image Retouching",
  description:
    "Learn a user's retouching preference from exemplars and adapt it to new images without test-time fine-tuning.",
  keywords: [
    "image retouching",
    "personalization",
    "style transfer",
    "computer vision",
    "ECCV 2026",
  ],
  openGraph: {
    title: "RefRetouch | Tuning-free Personalized Image Retouching",
    description:
      "Learn a user's retouching preference from exemplars and adapt it to new images without test-time fine-tuning.",
    type: "website",
    images: [`${basePath}/og-v2.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "RefRetouch | Tuning-free Personalized Image Retouching",
    description:
      "Learn a user's retouching preference from exemplars and adapt it to new images without test-time fine-tuning.",
    images: [`${basePath}/og-v2.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
