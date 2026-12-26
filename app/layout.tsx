import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store/store-context";

export const metadata: Metadata = {
  title: "Atelier Rail — Tactile Garment Studio & Storefront",
  description:
    "Interactive clothing rail storefront featuring heavyweight organic cotton tees, lambswool knitwear, oxford shirts, and 400 gsm fleece.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
