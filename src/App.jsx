import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider }      from './contexts/AppContext'
import { AuthProvider }     from './contexts/AuthContext'
import { CartProvider }     from './contexts/CartContext'
import { WishlistProvider } from './contexts/WishlistContext'
import { ProductProvider }  from './contexts/ProductContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <WishlistProvider>
                <AppRoutes />
              </WishlistProvider>
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </AppProvider>
    </BrowserRouter>
  )
}

export default App
