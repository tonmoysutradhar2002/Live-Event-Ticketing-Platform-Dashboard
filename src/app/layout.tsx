import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import Providers from "@/redux/Providers";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Live Event Tickets",
  description: "Choose your seats, pay and get your tickets",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <NextTopLoader color="#553283" showSpinner={false} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
