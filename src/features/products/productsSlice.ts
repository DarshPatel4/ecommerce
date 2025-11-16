import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import client from '../../api/client'
import type { Product, CategoryOption } from '../../types'

type ProductsState = {
  items: Product[]
  total: number
  categories: CategoryOption[]
  selectedCategory: string
  page: number
  limit: number
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  total: 0,
  categories: [],
  selectedCategory: 'all',
  page: 1,
  limit: 12,
  loading: false,
  error: null
}

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const { data } = await client.get('/products/categories')
  const normalized: CategoryOption[] = Array.isArray(data)
    ? data.map((c: any) =>
        typeof c === 'string'
          ? { slug: c, name: c }
          : { slug: c.slug ?? String(c), name: c.name ?? c.slug ?? String(c) }
      )
    : []
  return normalized
})

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ category, page, limit }: { category: string; page: number; limit: number }, { rejectWithValue }) => {
    try {
      const skip = (page - 1) * limit
      const url =
        category === 'all'
          ? `/products?limit=${limit}&skip=${skip}`
          : `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
      const { data } = await client.get(url)
      return data
    } catch (e: any) {
      return rejectWithValue(e?.response?.data?.message || 'Failed to load products')
    }
  }
)

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload
      state.page = 1
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload
      })
      .addCase(fetchProducts.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload.products
        state.total = action.payload.total
        state.loading = false
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Error'
      })
  }
})

export const { setCategory, setPage } = productsSlice.actions
export default productsSlice.reducer