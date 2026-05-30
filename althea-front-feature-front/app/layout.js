"use client";

import "./globals.css";
import DesktopFooter from "../components/layout/DesktopFooter";
import SiteHeader from "../components/layout/SiteHeader";
import ChatWidget from "../components/chat/ChatWidget";
import MiniCart from "../components/cart/MiniCart";
import { CartProvider } from "../context/CartContext";

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, padding: 0 }}>
        <CartProvider>
          <MiniCart />
          <SiteHeader />

          <main style={{ minHeight: "calc(100vh - 200px)" }}>{children}</main>

          <DesktopFooter />
          <ChatWidget />
        </CartProvider>
      </body>
    </html>
  );
}
