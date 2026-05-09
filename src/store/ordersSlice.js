import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api";

export const createOrder = createAsyncThunk("orders/create", async (orderData, { rejectWithValue }) => {
  try {
    return await api.createOrder(orderData);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const fetchOrders = createAsyncThunk("orders/fetchAll", async () => {
  return await api.getOrders();
});

const ordersSlice = createSlice({
  name: "orders",
  initialState: { items: [], currentOrder: null, status: "idle", error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => { state.status = "loading"; state.error = null; })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentOrder = action.payload;
        state.items.unshift(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  }
});

export default ordersSlice.reducer;
