"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import HeaderSearchBar from "./HeaderSearchBar";
import { useCart } from "../../context/CartContext";
import {
  prepareLogoutSession,
  getAuthToken,
  getAuthUser,
  isAdminUser,
} from "../../services/authSession";
import styles from "./SiteHeader.module.css";

function NavAdminDashboardLink() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(isAdminUser());
  }, [pathname]);

  if (!visible) return null;

  return (
    <Link href="/admin" className={styles.navLink}>
      Dashboard
    </Link>
  );
}

function NavAuth() {
  const pathname = usePathname();
  const { resetLocalCart } = useCart();
  const [loggedIn, setLoggedIn] = useState(false);
  const [displayName, setDisplayName] = useState("");

  useEffect(() => {
    setLoggedIn(!!getAuthToken());
    const u = getAuthUser();
    const name =
      typeof u?.fullName === "string" && u.fullName.trim()
        ? u.fullName.trim()
        : typeof u?.email === "string"
          ? u.email
          : "";
    setDisplayName(name);
  }, [pathname]);

  function handleLogout() {
    prepareLogoutSession();
    resetLocalCart();
    window.location.href = "/";
  }

  if (!loggedIn) {
    return (
      <Link href="/login" className={styles.navLink}>
        Connexion
      </Link>
    );
  }

  return (
    <span className={styles.authGroup}>
      {displayName ? (
        <span className={styles.userName} title={displayName}>
          {displayName}
        </span>
      ) : null}
      <button type="button" onClick={handleLogout} className={styles.navBtn}>
        Déconnexion
      </button>
    </span>
  );
}

function NavCartLink() {
  const { cart, setIsMiniCartOpen } = useCart();
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <button
      type="button"
      onClick={() => setIsMiniCartOpen(true)}
      className={`${styles.navBtn} ${styles.cartBtn}`}
    >
      Panier
      {itemCount > 0 ? (
        <span className={styles.cartBadge}>{itemCount}</span>
      ) : null}
    </button>
  );
}

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.topRow}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark} aria-hidden="true">
            A
          </span>
          <span className={styles.logoText}>Althea Systems</span>
        </Link>

        <div className={styles.searchSlot}>
          <HeaderSearchBar />
        </div>
      </div>

      <nav className={styles.nav} aria-label="Navigation principale">
        <Link href="/" className={styles.navLink}>
          Accueil
        </Link>
        <Link href="/products" className={styles.navLink}>
          Catalogue
        </Link>
        <Link href="/search" className={styles.navLink}>
          Recherche
        </Link>
        <NavCartLink />
        <Link href="/account" className={styles.navLink}>
          Compte
        </Link>
        <NavAdminDashboardLink />
        <NavAuth />
      </nav>
    </header>
  );
}
