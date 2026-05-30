import { httpClient } from "./http/client";
import { API_ROUTES } from "../routes";

export async function fetchMyPaymentMethods() {
  const data = await httpClient(API_ROUTES.users.listPayments, { method: "GET" });
  if (Array.isArray(data?.paymentMethods)) return data.paymentMethods;
  if (Array.isArray(data)) return data;
  return [];
}

export async function addPaymentMethod(payload) {
  return httpClient(API_ROUTES.users.addPayment, {
    method: "POST",
    body: JSON.stringify({
      paymentMethodId: String(payload.paymentMethodId || "").trim(),
      cardName: payload.cardName?.trim() || undefined,
    }),
  });
}

export async function deletePaymentMethod(paymentMethodId) {
  return httpClient(API_ROUTES.users.deletePayment(paymentMethodId), {
    method: "DELETE",
  });
}
