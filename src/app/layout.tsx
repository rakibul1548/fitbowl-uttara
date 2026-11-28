import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL('https://fitbowl-uttara.com'),
  title: "FITBOWL – UTTARA | Eat Clean. Stay Fit. Premium Healthy Food",
  description:
    "Fresh, nutritious, and delicious wholesome bowls and snacks in Uttara, Dhaka. Order Chia Seed Fruit Bowl, Dates Power Muesli Bowl, Fit Energy Ball, and Chickpea Protein Bowl delivered fresh to your door.",
  keywords: [
    "Fitbowl Uttara",
    "Healthy food Uttara",
    "Chia seed bowl Dhaka",
    "Muesli bowl Uttara",
    "Protein snack Dhaka",
    "Eat clean stay fit",
    "Fresh salad delivery Uttara",
  ],
  openGraph: {
    title: "FITBOWL – UTTARA | Eat Clean. Stay Fit.",
    description: "Premium fresh bowls, snacks and salads crafted for everyday wellness in Uttara.",
    images: ["/images/fitbowl-logo.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Montserrat:ital,wght@0,500;0,600;0,700;0,800;0,900;1,600;1,700&family=Nunito+Sans:ital,opsz,wght@0,6..12,300..800;1,6..12,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF6EC] text-[#173E26] font-sans antialiased selection:bg-[#A3CF45]/30 selection:text-[#173E26]">
        <LanguageProvider>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
