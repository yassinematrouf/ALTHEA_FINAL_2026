"use client";

import { useState } from "react";
import styles from "./admin.module.css";
import Sidebar from "./_components/Sidebar";
import {
  DEFAULT_PANEL_ID,
  MENU_ITEMS,
  getPanelById,
} from "./_panels/menuConfig";

export default function AdminDashboardPage() {
  const [activeId, setActiveId] = useState(DEFAULT_PANEL_ID);
  const active = getPanelById(activeId) ?? MENU_ITEMS[0];
  const PanelComponent = active.component;

  return (
    <div className={styles.shell}>
      <Sidebar activeId={activeId} onSelect={setActiveId} />
      <main className={styles.content}>
        <PanelComponent />
      </main>
    </div>
  );
}
