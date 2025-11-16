export type User = {
  id: number
  username: string
  email?: string
}

export type Product = {
  id: number
  title: string
  price: number
  rating: number
  thumbnail: string
  images?: string[]
  category: string
}

export type CartItem = {
  id: number
  title: string
  price: number
  thumbnail: string
  quantity: number
}

export type CategoryOption = {
  slug: string
  name: string
}