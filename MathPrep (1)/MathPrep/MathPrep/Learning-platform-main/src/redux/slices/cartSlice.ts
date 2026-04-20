import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Course } from "../../types/course";
import {
  showError,
  showSuccess,
  showInfo,
  showWarning,
} from "../../utils/toastService";

interface CartState {
  items: Course[];
}

const initialState: CartState = {
  items: JSON.parse(localStorage.getItem("cartItems") || "[]"),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Course>) {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        showSuccess("Course added to cart.");
        localStorage.setItem("cartItems", JSON.stringify(state.items));
      } else {
        showInfo("This course is already in your cart.");
      }
    },
    removeFromCart(state, action: PayloadAction<Course>) {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
      localStorage.setItem("cartItems", JSON.stringify(state.items));
      showWarning("Course removed from cart.");
    },
    clearCart(state) {
      state.items = [];
      showError("Cart cleared.");
      localStorage.removeItem("cartItems");
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
