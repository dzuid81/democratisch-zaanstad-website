import React from "react";
import "../globals.css";

export default function StudioRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-white text-[#1A2420] antialiased">
        {children}
      </body>
    </html>
  );
}
