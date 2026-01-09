import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (_, thunkAPI) => {
  try { const response = await api.get("/products"); return response.data; } 
  catch (err) { return thunkAPI.rejectWithValue(err.response.data); }
});

export const addProduct = createAsyncThunk("products/addProduct", async (data, thunkAPI) => {
  try { const response = await api.post("/products", data); return response.data; } 
  catch (err) { return thunkAPI.rejectWithValue(err.response.data); }
});

const productsSlice = createSlice({
  name: "products",
  initialState: { list: [], loading: false, error: null },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(addProduct.pending, (state) => { state.loading = true; })
      .addCase(addProduct.fulfilled, (state, action) => { state.loading = false; state.list.push(action.payload); })
      .addCase(addProduct.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default productsSlice.reducer;
