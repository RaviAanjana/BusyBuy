// Implement your code for auth reducer

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { auth, db } from "../../config/firebase";
import { doc, setDoc } from "firebase/firestore";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

export const registerAsyncState = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      // Firestore में सिर्फ safe fields save करो
      await setDoc(doc(db, "users", user.uid), {
        name,
        email,
        createdAt: new Date(),
      });

      return { uid: user.uid, email: user.email, name };
    } catch (error) {
      return rejectWithValue(error.message); // ✅ सिर्फ message पास करो
    }
  },
);

export const loginAsyncState = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;
      return { uid: user.uid, email: user.email };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

const Initial_State = {
  user: null,
  loading: false,
  error: null,
};
export const authSlice = createSlice({
  name: "auth",
  initialState: Initial_State,
  reducers: {
    logout: (state) => {
      state.user = null;
    },
    setAuthUser: (state, action) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerAsyncState.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAsyncState.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(registerAsyncState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginAsyncState.pending, (state, action) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAsyncState.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginAsyncState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const authReducer = authSlice.reducer;
export const { logout, setAuthUser } = authSlice.actions;
export const authSelector = (state) => state.auth;
