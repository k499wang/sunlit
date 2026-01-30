import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sun Life Canada | Insurance, Investments & Health",
  description: "Sun Life Canada - Plan your future with clarity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}