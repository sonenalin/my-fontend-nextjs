import type { Metadata } from "next";
import { Noto_Sans_Lao } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Fooder from "@/components/fooder";

// โหลดฟอนต์ภาษาลาว
const laoFont = Noto_Sans_Lao({
  variable: "--font-lao",
  subsets: ["lao"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "My nextjs project Web fontend ສະບາຍດີ",
  description: "Hi Hello",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lo">
      <body className={`${laoFont.variable} antialiased flex flex-col min-h-screen`}>
        <Header />
        {children}
        <Fooder />
      </body>
    </html>
  );
}
