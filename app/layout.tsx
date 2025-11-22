import type { Metadata } from "next";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio - Mahasiswa Teknik Informatika",
  description: "Portfolio seorang mahasiswa Teknik Informatika semester 3 dengan minat di Data Analyst dan Finance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
