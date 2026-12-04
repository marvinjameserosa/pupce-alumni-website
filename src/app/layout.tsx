import type { Metadata } from "next";
import { Cinzel, Libre_Baskerville, Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "PUP College of Engineering Alumni Network | Polytechnic University of the Philippines",
  description:
    "Reconnect with the Polytechnic University of the Philippines College of Engineering community through our alumni directory, programs, events, stories, and career network.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${libreBaskerville.variable} ${cinzel.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body
        className="font-sans antialiased bg-white text-[#1e1e1e]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
