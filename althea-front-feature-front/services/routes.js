// le host est choisi dans api/http/client.js selon le préfixe du chemin
export const API_ROUTES = {
  home: {
    getPage: "/home",
  },
  categories: {
    list: "/categories",
    byId: (categoryId) => `/categories/${categoryId}`,
    products: (categoryId) => `/categories/${categoryId}/products`,
  },
  products: {
    list: "/products",
    byId: (productId) => `/products/${productId}`,
    images: (productId) => `/products/${productId}/images`,
    availability: (productId) => `/products/${productId}/availability`,
    similar: (productId) => `/products/${productId}/similar`,
  },
  cart: {
    get: "/api/cart",
    total: "/api/cart/total",
    validate: "/api/cart/validate",
    addItem: "/api/cart/add",
    updateItem: (productId) => `/api/cart/update/${productId}`,
    deleteItem: (productId) => `/api/cart/remove/${productId}`,
    clear: "/api/cart/clear",
  },
  search: {
    products: "/products",
    facets: "/products/facets",
    sortOptions: "/products/sort-options",
  },
  checkout: {
    init: "/api/orders/checkout",
    state: "/api/orders/checkout/draft",
    summary: "/api/orders/checkout/summary",
    confirm: "/api/orders/pay",
    result: "/api/orders/checkout/result",
  },
  orders: {
    mine: "/api/orders/mine",
    byId: (orderId) => `/api/orders/${orderId}`,
  },
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    confirmEmail: "/api/auth/confirm-email",
    logout: "/api/auth/logout",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: (token) => `/api/auth/reset-password/${token}`,
    verifyEmail: (token) => `/api/auth/verify-email/${token}`,
    resendConfirmation: "/api/auth/resend-confirmation",
  },
  users: {
    updateProfile: "/api/users/profile",
    addAddress: "/api/users/addresses",
    listPayments: "/api/users/payments",
    addPayment: "/api/users/payments",
    deletePayment: (id) => `/api/users/payments/${id}`,
  },
  addresses: {
    list: "/api/addresses",
    create: "/api/addresses",
    byId: (addressId) => `/api/addresses/${addressId}`,
  },
  contact: {
    submit: "/api/form",
  },
  chatbot: {
    start: "/api/chat/start",
    message: "/api/chat/message",
    end: "/api/chat/end",
    escalate: "/api/chat/escalate",
  },
};
