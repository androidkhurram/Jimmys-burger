import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyOrderButton } from "@/components/StickyOrderButton";
import { SITE_NAME } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} | Plano Burgers & Pakistani Catering`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "From juicy burgers to authentic Pakistani cuisine — and full-service catering for weddings, parties, and corporate events in Plano, TX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-ink">
        <Navbar />
        <main className="flex-1 pb-28 md:pb-0">{children}</main>
        <Footer />
        <StickyOrderButton />
      </body>
    </html>
  );
}
