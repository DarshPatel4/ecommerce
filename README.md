# React E-commerce App

## Stack
- React + Vite + TypeScript
- Redux Toolkit, React Router
- Chakra UI
- Axios
- dummyjson API

## Features
- Authentication with JWT stored in localStorage
- Product listing with category filter and server-side pagination
- Cart add/remove/update/clear with localStorage persistence
- Protected checkout route and order placement

## Setup
- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## API
- Login: POST `https://dummyjson.com/auth/login`
- Products: GET `https://dummyjson.com/products`
- Categories: GET `https://dummyjson.com/products/categories`
- Category products: GET `https://dummyjson.com/products/category/{category}`

## Design Decisions
- Vite + TS for fast DX and type safety
- Redux Toolkit slices for `auth`, `products`, `cart`
- Async thunks manage API calls and loading/error states
- Store subscription persists cart; auth token stored on login
- Chakra UI for responsive components

## How It Works
- Login dispatches `auth/login`, stores token and user, redirects to home
- Home loads categories and products; category change resets page
- Cart updates via reducers; count visible in navbar
- Checkout route uses ProtectedRoute; place order clears cart and shows toast
- Use username : darsh  and password:12345

## Git History
- `feat: scaffold project`
- `feat: add redux setup`
- `feat: implement authentication`
- `feat: implement product list`
- `feat: implement cart`
- `feat: implement checkout`
- `chore: final polish`

## Improvements
- Persist auth via middleware instead of reducers
- Product details page
- Better error boundaries and retry
- Unit and integration tests
