import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Mechanic Service",
  description: "Mobile mechanic at your location",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body className="min-h-screen bg-[#f6f7fb] text-slate-900">
        {children}
      </body>
    </html>
  );
}
