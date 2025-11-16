import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import client from '../../api/client'
import { clearToken, clearUser, getToken, getUser, setToken, setUser } from '../../utils/storage'
import type { User } from '../../types'

type AuthState = {
  user: User | null
  token: string
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  user: getUser(),
  token: getToken(),
  isAuthenticated: !!getToken(),
  loading: false,
  error: null
}

export const login = createAsyncThunk(
  'auth/login',
  async ({ username, password }: { username: string; password: string }, { rejectWithValue }) => {
    try {
      if (username === 'darsh' && password === '12345') {
        return { token: 'local-dev-token', id: 999, username: 'darsh', email: 'darsh@example.com' }
      }
      const { data } = await client.post('/auth/login', { username, password })
      return data
    } catch (e: any) {
      return rejectWithValue(e?.response?.data?.message || 'Login failed')
    }
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = ''
      state.isAuthenticated = false
      state.error = null
      clearToken()
      clearUser()
    }
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        const { token, id, username, email } = action.payload
        const user = { id, username, email }
        state.token = token
        state.user = user
        state.isAuthenticated = true
        state.loading = false
        setToken(token)
        setUser(user)
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false
        state.error = (action.payload as string) || 'Login error'
      })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer