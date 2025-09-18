// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Dark Gold Project",
  description: "A Next.js project with dark & gold theme",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>✨ Dark Gold Project ✨</header>
        <main>{children}</main>
        <footer>© 2025 Dark Gold Project | All Rights Reserved</footer>
      </body>
    </html>
  );
}
