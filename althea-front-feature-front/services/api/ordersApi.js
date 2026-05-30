import { API_CONFIG } from "../config";
import { httpClient } from "./http/client";
import { API_ROUTES } from "../routes";

export async function fetchMyOrders() {
  if (API_CONFIG.useMocks) {
    return { orders: [] };
  }

  return httpClient(API_ROUTES.orders.mine);
}

export async function fetchOrderById(orderId) {
  if (API_CONFIG.useMocks) {
    return { order: null };
  }

  return httpClient(API_ROUTES.orders.byId(Number(orderId)));
}
