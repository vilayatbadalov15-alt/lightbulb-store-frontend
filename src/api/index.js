const PRODUCT_API = "http://localhost:8000/api";
const ORDER_API = "http://localhost:8001/api";

export const api = {
  async getProducts() {
    const res = await fetch(`${PRODUCT_API}/products`);
    if (!res.ok) throw new Error("Не удалось загрузить товары");
    return res.json();
  },

  async getProductById(id) {
    const res = await fetch(`${PRODUCT_API}/products/${id}`);
    if (!res.ok) throw new Error("Товар не найден");
    return res.json();
  },

  async createOrder(orderData) {
    const res = await fetch(`${ORDER_API}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.detail || "Ошибка при создании заказа");
    }
    return res.json();
  },

  async getOrders() {
    const res = await fetch(`${ORDER_API}/orders`);
    if (!res.ok) throw new Error("Не удалось загрузить заказы");
    return res.json();
  }
};
