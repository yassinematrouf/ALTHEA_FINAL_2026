"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getAuthToken, getAuthUser } from "../../services/authSession";
import styles from "./admin.module.css";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [access, setAccess] = useState("checking");

  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      const next = encodeURIComponent(pathname || "/admin");
      router.replace(`/login?next=${next}`);
      return;
    }

    if (getAuthUser()?.role !== "ADMIN") {
      setAccess("forbidden");
      return;
    }

    setAccess("allowed");
  }, [pathname, router]);

  if (access === "checking") {
    return (
      <div className={styles.guardState}>
        <p className={styles.guardMessage}>Vérification des accès…</p>
      </div>
    );
  }

  if (access === "forbidden") {
    return (
      <div className={styles.guardState}>
        <h1 className={styles.guardTitle}>Accès refusé</h1>
        <p className={styles.guardMessage}>
          Vous n&apos;avez pas les permissions nécessaires pour accéder au
          backoffice.
        </p>
        <Link href="/" className={styles.guardLink}>
          Retour à l&apos;accueil
        </Link>
      </div>
    );
  }

  return children;
}
