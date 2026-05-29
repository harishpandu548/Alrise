import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alrise Elevators — All Types of Lift Erection & Services in Hyderabad",
  description:
    "Alrise Elevators offers lift service, elevator manufacturing, maintenance, installation, and AMC for all branded lifts including KONE, Johnson, Schneider, Home Lift, Hydraulic, Vacuum, and MRL lifts across Hyderabad and India.",
  keywords:
    "elevator service Hyderabad, lift installation, elevator maintenance, AMC lifts, KONE lift service, hydraulic elevator, MRL lift, Alrise Elevators",
  openGraph: {
    title: "Alrise Elevators — All Types of Lift Erection & Services",
    description:
      "Safe, modern, efficient and reliable vertical services. Trusted across commercial and residential spaces in Hyderabad and pan-India.",
    type: "website",
    url: "https://www.alriseelevators.com",
  },
  icons: {
    icon: [
      { url: "/images/alrise-logo/l (1).png", sizes: "32x32" },
      { url: "/images/alrise-logo/l (1).png", sizes: "192x192" },
      { url: "/images/alrise-logo/l (1).png", sizes: "512x512" },
    ],
    shortcut: "/images/alrise-logo/l (1).png",
    apple: "/images/alrise-logo/l (1).png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
