import type { Metadata } from "next";
import "./globals.css";
import "./responsive.css";
import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import Footer from "./components/Footer";

//USE FOR SEO
export const metadata: Metadata = {
  title: "RM'S DIGITAL PRINTING",
  description:
    "Affordable Mugs, Sintra Board, Money Envelopes, Ref Magnets and Loot Bags for all occassions and sourvenirs",
  keywords:
    "mugs, magic mugs, affordable mugs sintra, sintra boards, affordable sintra boards, money envelopes, affordable money envelopes, ref magnets, affordable ref magnets, loot bags, affordable loot bags",
  openGraph: {
    title: "RM'S DIGITAL PRINTING",
    description:
      "Affordable Mugs, Sintra Board, Money Envelopes, Ref Magnets and Loot Bags for all occassions and souvenirs",
    url: "https://yourdomain.com",
    siteName: "RM'S DIGITAL PRINTING",
    images: [
      {
        url: "/banner.jpg", // Make sure this is a real image path
        width: 1200,
        height: 630,
        alt: "Company Banner",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <style>
          @import
          url('https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
        </style>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="wrapper">
          <Toaster position="top-center" />
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
