import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAST - Sistem Administrasi Sekolah Terpadu",
  description: "Aplikasi administrasi sekolah untuk SD, SMP, SMA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
