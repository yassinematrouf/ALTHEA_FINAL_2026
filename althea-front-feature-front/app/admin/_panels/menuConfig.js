import DashboardPanel from "./DashboardPanel";
import HomeCmsPanel from "./HomeCmsPanel";
import CategoriesPanel from "./CategoriesPanel";
import ProductsPanel from "./ProductsPanel";
import OrdersPanel from "./OrdersPanel";
import UsersPanel from "./UsersPanel";
import ContactPanel from "./ContactPanel";
import PaymentsPanel from "./PaymentsPanel";

export const MENU_GROUPS = [
  { id: "analytics", label: "Suivi" },
  { id: "resources", label: "Gestion des ressources" },
];

export const MENU_ITEMS = [
  {
    id: "dashboard",
    label: "Tableau de bord",
    icon: "📊",
    group: "analytics",
    component: DashboardPanel,
  },
  {
    id: "home-cms",
    label: "Page d'accueil (CMS)",
    icon: "🏠",
    group: "resources",
    component: HomeCmsPanel,
  },
  {
    id: "categories",
    label: "Catégories",
    icon: "🗂️",
    group: "resources",
    component: CategoriesPanel,
  },
  {
    id: "products",
    label: "Produits",
    icon: "📦",
    group: "resources",
    component: ProductsPanel,
  },
  {
    id: "orders",
    label: "Commandes",
    icon: "🧾",
    group: "resources",
    component: OrdersPanel,
  },
  {
    id: "users",
    label: "Utilisateurs",
    icon: "👥",
    group: "resources",
    component: UsersPanel,
  },
  {
    id: "contact",
    label: "Messages",
    icon: "✉️",
    group: "resources",
    component: ContactPanel,
  },
  {
    id: "payments",
    label: "Paiements",
    icon: "💳",
    group: "resources",
    component: PaymentsPanel,
  },
];

export const DEFAULT_PANEL_ID = "dashboard";

export function getPanelById(id) {
  return MENU_ITEMS.find((item) => item.id === id) ?? null;
}
