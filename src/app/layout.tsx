import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Posgrado - Universidad",
  description: "Sitio institucional de posgrado",
};

export default function DisenoRaiz({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
