import { createSlice } from "@reduxjs/toolkit";

const loadCart = () => {
  try { return JSON.parse(localStorage.getItem("cart")) || []; }
  catch { return []; }
};

const cartSlice = createSlice({
  name: "cart",
  initialState: loadCart(),
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1 } = action.payload;
      const existing = state.find(item => item.id === product.id);
      if (existing) {
        existing.qty += quantity;
      } else {
        state.push({ ...product, qty: quantity });
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
    removeFromCart: (state, action) => {
      const next = state.filter(item => item.id !== action.payload);
      localStorage.setItem("cart", JSON.stringify(next));
      return next;
    },
    clearCart: () => {
      localStorage.removeItem("cart");
      return [];
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
