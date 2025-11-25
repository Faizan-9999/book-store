import { createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";

const initialState = {
  cartItems: [],
  wishlistItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    // Cart actions
    addToCart: (state, action) => {
      const existingItem = state.cartItems.find(
        (item) => item._id === action.payload._id
      );
      if (!existingItem) {
        state.cartItems.push(action.payload);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Item added to cart",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "warning",
          title: "Item already in cart",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload
      );
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Item removed from cart",
        showConfirmButton: false,
        timer: 1500,
      });
    },
    clearCart: (state) => {
      state.cartItems = [];
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Cart cleared",
        showConfirmButton: false,
        timer: 1500,
      });
    },

    // Wishlist actions
    addToWishlist: (state, action) => {
      const existingItem = state.wishlistItems.find(
        (item) => item._id === action.payload._id
      );
      if (!existingItem) {
        state.wishlistItems.push(action.payload);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Item added to Wishlist",
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          position: "top-end",
          icon: "warning",
          title: "Item already in Wishlist",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    },
    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (item) => item._id !== action.payload
      );
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Item removed from Wishlist",
        showConfirmButton: false,
        timer: 1500,
      });
    },
    clearWishlist: (state) => {
      state.wishlistItems = [];
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Wishlist cleared",
        showConfirmButton: false,
        timer: 1500,
      });
    },
  },
});

// Export all actions
export const {
  addToCart,
  removeFromCart,
  clearCart,
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = cartSlice.actions;

// Export the reducer as default
export default cartSlice.reducer;