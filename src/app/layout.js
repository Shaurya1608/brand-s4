import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  title: "BRAND R.COMM 2026",
  description: "Where India's agri-industry moves from innovation to adoption.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/seasons/season-4/hero/hero-season-4.webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-brand-surface text-brand-dark">
        {children}
      </body>
    </html>
  );
}
