import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      console.log("action payload is", JSON.stringify(action.payload))
      console.log("before adding product is", JSON.stringify(state.cartItems))

      const existingProduct = state.cartItems.find((item) => item.id === product.id);
      console.log("existing product are", existingProduct)
      console.log("existing product are using json", JSON.stringify(existingProduct))

      if (existingProduct) {
        existingProduct.quantity = existingProduct.quantity + 1;
      } else {
        state.cartItems.push({ ...product, quantity: 1, });
      }

      console.log("after adding product is", JSON.stringify(state.cartItems))
      console.log("now state is", JSON.stringify(state))
    },

    removeFromCart: (state, action) => {
      const productId = action.payload;
      // state.cartItems = state.cartItems.filter((item) => item.id !== productId);

      const index = state.cartItems.findIndex(item => item.id === productId);
      if (index !== -1)
        state.cartItems.splice(index, 1)
    },

    incrementQuantity: (state, action) => {
      const productId = action.payload;
      const existingProduct = state.cartItems.find((item) => item.id === productId);

      if (existingProduct) {
        existingProduct.quantity += 1;
      }
    },

    decrementQuantity: (state, action) => {
      const productId = action.payload;

      const existingProduct = state.cartItems.find(
        item => item.id === productId
      );

      if (existingProduct) {
        existingProduct.quantity -= 1;

        if (existingProduct.quantity <= 0) {
          state.cartItems = state.cartItems.filter(
            item => item.id !== productId
          );
        }
      }
    },

    clearCart: (state) => {
      state.cartItems = [];
    },

  },

});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart } = cartSlice.actions;

export default cartSlice.reducer;