import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { toast } from "react-toastify";

// Async thunk to add/update card in ONE document
export const getCardAsyncState = createAsyncThunk(
  "card/addItem",
  async ({ data, userId }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, "card", String(userId));
      const snapDoc = await getDoc(docRef);

      if (snapDoc.exists()) {
        const existingData = snapDoc.data();
        const cards = existingData.cards || [];
        const index = cards.findIndex((item) => item.id === data.id);

        let updatedProduct;
        if (index !== -1) {
          updatedProduct = {
            ...cards[index],
            quantity: (cards[index].quantity || 1) + 1,
          };
          cards[index] = updatedProduct;
        } else {
          updatedProduct = { ...data, quantity: 1 };
          cards.push(updatedProduct);
        }

        await setDoc(docRef, { cards, updatedAt: Date.now() });
        return updatedProduct;
      } else {
        const newcard = {
          cards: [{ ...data, quantity: 1 }],
          createdAt: Date.now(),
        };
        await setDoc(docRef, newcard);
        return newcard.cards;
      }
    } catch (error) {
      console.error("Firestore error:", error.message);
      return rejectWithValue(error.message);
    }
  },
);
export const removeCardAsyncState = createAsyncThunk(
  "card/removeItem",
  async ({ productId, userId }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, "card", String(userId));
      const snapDoc = await getDoc(docRef);

      if (snapDoc.exists()) {
        const existingData = snapDoc.data();
        let cards = existingData.cards || [];

        const index = cards.findIndex((item) => item.id === productId);

        if (index !== -1) {
          if (cards[index].quantity > 1) {
            // ✅ qty कम करो
            cards[index] = {
              ...cards[index],
              quantity: cards[index].quantity - 1,
            };
          } else {
            // ✅ qty = 1 → remove product
            cards = cards.filter((item) => item.id !== productId);
          }

          await setDoc(docRef, { cards, updatedAt: Date.now() });
          return { productId, cards };
        }
      }
    } catch (error) {
      console.error("Firestore error:", error.message);
      return rejectWithValue(error.message);
    }
  },
);
export const deleteItemAsyncState = createAsyncThunk(
  "card/deleteItem",
  async ({ productId, userId }, { rejectWithValue }) => {
    try {
      const docRef = doc(db, "card", String(userId));
      const snapDoc = await getDoc(docRef);

      if (snapDoc.exists()) {
        let cards = snapDoc.data().cards || [];

        // ✅ सीधे filter करके product हटाओ
        cards = cards.filter((item) => item.id !== productId);

        await setDoc(docRef, { cards });
        toast.success("Product Removed Successfully!");
        return cards;
      }
    } catch (error) {
      console.error("Firestore error:", error.message);
      return rejectWithValue(error.message);
    }
  },
);

const Initial_State = {
  cards: [],

  error: null,
};

export const cardSlice = createSlice({
  name: "cart",
  initialState: Initial_State,
  reducers: {
    clearcard: (state) => {
      state.cards = [];
    },
    getCardData: (state, action) => {
      state.cards = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCardAsyncState.pending, (state) => {
        state.error = null;
      })
      .addCase(getCardAsyncState.fulfilled, (state, action) => {
        const updatedProduct = action.payload;

        const index = state.cards.findIndex(
          (item) => item.id === updatedProduct.id,
        );
        if (index !== -1) {
          state.cards[index] = updatedProduct;
        } else {
          state.cards.push(updatedProduct);
        }
      })
      .addCase(getCardAsyncState.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeCardAsyncState.fulfilled, (state, action) => {
        const { productId, cards } = action.payload;
        state.cards = cards;
      })
      .addCase(deleteItemAsyncState.fulfilled, (state, action) => {
        state.cards = action.payload;
      });
  },
});

export const cardReducer = cardSlice.reducer;
export const { clearcard, getCardData } = cardSlice.actions;
export const cardSelector = (state) => state.cart;
