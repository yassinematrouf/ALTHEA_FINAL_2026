import { httpClient } from "../../../services/api/http/client";

function buildQuery(params) {
  if (!params || typeof params !== "object") return "";
  const usp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v !== undefined && v !== null && v !== "") usp.append(key, v);
      });
    } else {
      usp.append(key, value);
    }
  }
  const s = usp.toString();
  return s ? `?${s}` : "";
}

function get(path, params) {
  return httpClient(`${path}${buildQuery(params)}`, { method: "GET" });
}

function post(path, body) {
  return httpClient(path, {
    method: "POST",
    body: JSON.stringify(body ?? {}),
  });
}

function put(path, body) {
  return httpClient(path, {
    method: "PUT",
    body: JSON.stringify(body ?? {}),
  });
}

function patch(path, body) {
  return httpClient(path, {
    method: "PATCH",
    body: JSON.stringify(body ?? {}),
  });
}

function del(path, params) {
  return httpClient(`${path}${buildQuery(params)}`, { method: "DELETE" });
}

export const productsApi = {
  list: (params) => get("/admin/products", params),
  get: (id) => get(`/admin/products/${id}`),
  create: (data) => post("/admin/products", data),
  update: (id, data) => put(`/admin/products/${id}`, data),
  remove: (id) => del(`/admin/products/${id}`, { confirm: true }),
  removeMany: (ids) =>
    Promise.all((ids ?? []).map((id) => productsApi.remove(id))),
  updateStock: (id, data) => put(`/admin/products/${id}/stock`, data),
  addImage: (id, data) => post(`/admin/products/${id}/images`, data),
  addImageFile: (id, formData) =>
    httpClient(`/admin/products/${id}/images`, {
      method: "POST",
      body: formData,
    }),
  deleteImage: (id, imageId) =>
    httpClient(`/admin/products/${id}/images/${imageId}`, { method: "DELETE" }),
};

export const categoriesApi = {
  list: () => get("/admin/categories"),
  get: (id) => get(`/admin/categories/${id}`),
  create: (data) => post("/admin/categories", data),
  update: (id, data) => put(`/admin/categories/${id}`, data),
  uploadCategoryImageFile: (id, formData) =>
    httpClient(`/admin/categories/${id}/image`, {
      method: "POST",
      body: formData,
    }),
  deleteUploadedImage: (id) =>
    httpClient(`/admin/categories/${id}/image`, { method: "DELETE" }),
  remove: (id) => del(`/admin/categories/${id}`),
  removeMany: (ids) =>
    Promise.all((ids ?? []).map((id) => categoriesApi.remove(id))),
  productsByCategory: (categoryId) =>
    get(`/admin/categories/${categoryId}/products`),
};

export const ordersApi = {
  list: (params) => get("/admin/orders", params),
  get: (id) => get(`/admin/orders/${id}`),
  updateStatus: (id, data) => put(`/admin/orders/${id}/status`, data),
  refund: (id) => post(`/admin/orders/${id}/refund`),
  removeMany: () =>
    Promise.reject(
      new Error("La suppression de commandes n'est pas supportée par le back.")
    ),
};

export const usersApi = {
  list: () => get("/admin/users"),
  get: (id) => get(`/admin/users/${id}`),
  update: (id, data) => put(`/admin/users/${id}`, data),
  remove: (id) => del(`/admin/users/${id}`),
  removeMany: (ids) =>
    Promise.all((ids ?? []).map((id) => usersApi.remove(id))),
  purchases: (id) => get(`/admin/users/${id}/purchases`),
  addresses: (id) => get(`/admin/users/${id}/addresses`),
};

export const homeCmsApi = {
  getCarousel: () => get("/admin/home/carousel"),
  createCarouselSection: (data) => post("/admin/home/carousel/sections", data),
  updateCarouselSection: (id, data) =>
    patch(`/admin/home/carousel/${id}`, data),
  deleteCarouselSection: (id) =>
    httpClient(`/admin/home/carousel/${id}`, { method: "DELETE" }),
  uploadCarouselSectionImage: (id, formData) =>
    httpClient(`/admin/home/carousel/${id}/image`, {
      method: "POST",
      body: formData,
    }),
  deleteCarouselSectionImage: (id) =>
    httpClient(`/admin/home/carousel/${id}/image`, { method: "DELETE" }),
  getHomepageText: () => get("/admin/home/homepage-text"),
  updateHomepageText: (data) => patch("/admin/home/homepage-text", data),
  getTopProducts: () => get("/admin/home/top-products"),
  addTopProduct: (data) => put("/admin/home/top-products", data),
  removeTopProduct: (id) =>
    httpClient(`/admin/home/top-products/${id}`, { method: "DELETE" }),
  getFooter: () => get("/admin/home/footer"),
  updateFooter: (data) => patch("/admin/home/footer", data),
};

export const contactApi = {
  list: () => get("/admin/contact/messages"),
  get: (id) => get(`/admin/contact/messages/${id}`),
  respond: (id, data) => post(`/admin/contact/messages/${id}/respond`, data),
  removeMany: () =>
    Promise.reject(
      new Error("La suppression de messages n'est pas supportée par le back.")
    ),
};

export const paymentsApi = {
  list: () => get("/admin/payments"),
  get: (id) => get(`/admin/payments/${id}`),
  refund: (id) => post(`/admin/payments/${id}/refund`),
};

export const dashboardApi = {
  dailySales: (params) => get("/admin/dashboard/sales/daily", params),
  weeklySales: (params) => get("/admin/dashboard/sales/weekly", params),
  averageBasket: (params) => get("/admin/dashboard/average-basket", params),
  categorySales: (params) => get("/admin/dashboard/category-sales", params),
};

const adminApi = {
  products: productsApi,
  categories: categoriesApi,
  orders: ordersApi,
  users: usersApi,
  homeCms: homeCmsApi,
  contact: contactApi,
  payments: paymentsApi,
  dashboard: dashboardApi,
};

export default adminApi;
