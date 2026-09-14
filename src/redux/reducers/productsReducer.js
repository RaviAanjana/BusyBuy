// Implement your code for product reducer

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../config/firebase";

export const getProductAsyncState = createAsyncThunk(
  "product/save",
  async (data, { rejectWithValue }) => {
    try {
      console.log("Data>>>>>", data);
      await setDoc(doc(db, "product", "allProducts"), {
        products: data,
        createdAt: new Date(),
      });
      return data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const Initial_State = {
  products: [],
  loading: false,
  error: "",
};
export const productSlice = createSlice({
  name: "product",
  initialState: Initial_State,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProductAsyncState.pending, (state, action) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(getProductAsyncState.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(getProductAsyncState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const productReducer = productSlice.reducer;
export const productSelector = (state) => state.products;
