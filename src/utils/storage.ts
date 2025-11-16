const CART_KEY = 'cart'
const TOKEN_KEY = 'token'
const USER_KEY = 'user'

export const getCart = () => {
  const v = localStorage.getItem(CART_KEY)
  return v ? JSON.parse(v) : []
}

export const setCart = (items: unknown) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export const getToken = () => localStorage.getItem(TOKEN_KEY) || ''
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

export const getUser = () => {
  const v = localStorage.getItem(USER_KEY)
  return v ? JSON.parse(v) : null
}
export const setUser = (u: unknown) => localStorage.setItem(USER_KEY, JSON.stringify(u))
export const clearUser = () => localStorage.removeItem(USER_KEY)