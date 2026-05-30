import { httpClient } from "./http/client";
import { API_ROUTES } from "../routes";

export async function fetchMyAddresses() {
  const data = await httpClient(API_ROUTES.addresses.list, { method: "GET" });
  return Array.isArray(data) ? data : [];
}

export async function createAddress(payload) {
  const body = {
    firstName: String(payload.firstName || "").trim(),
    lastName: String(payload.lastName || "").trim(),
    street: String(payload.street || "").trim(),
    city: String(payload.city || "").trim(),
    zipCode: String(payload.zipCode || "").trim(),
    country: String(payload.country || "").trim(),
    phone: String(payload.phone || "").trim(),
  };

  return httpClient(API_ROUTES.addresses.create, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function updateAddress(addressId, payload) {
  const body = {
    firstName: String(payload.firstName || "").trim(),
    lastName: String(payload.lastName || "").trim(),
    street: String(payload.street || "").trim(),
    city: String(payload.city || "").trim(),
    zipCode: String(payload.zipCode || "").trim(),
    country: String(payload.country || "").trim(),
    phone: String(payload.phone || "").trim(),
  };

  return httpClient(API_ROUTES.addresses.byId(addressId), {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function deleteAddress(addressId) {
  return httpClient(API_ROUTES.addresses.byId(addressId), {
    method: "DELETE",
  });
}
