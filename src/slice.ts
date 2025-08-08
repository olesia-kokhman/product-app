import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../src/types/models';
import axios from 'axios';

const BASE_URL = 'http://localhost:3001/products';

export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await axios.get<Product[]>(BASE_URL);
  return res.data;
});

export const addProduct = createAsyncThunk('products/add', async (product: Product) => {
  const res = await axios.post<Product>(BASE_URL, product);
  return res.data;
});

export const deleteProduct = createAsyncThunk('products/delete', async (id: number) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id;
});

export const updateProduct = createAsyncThunk('products/update', async (product: Product) => {
  const res = await axios.put<Product>(`${BASE_URL}/${product.id}`, product);
  return res.data;
});

interface ProductState {
  list: Product[];
  loading: boolean;
}

const initialState: ProductState = {
  list: [],
  loading: false,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.list = action.payload;
        state.loading = false;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.list = state.list.filter(p => p.id !== action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const i = state.list.findIndex(p => p.id === action.payload.id);
        if (i !== -1) state.list[i] = action.payload;
      });
  },
});

export default productSlice.reducer;
