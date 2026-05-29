import { useState } from 'react'
import { CartContext } from './cartContext'

function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addItem = (product, quantity) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id)

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      }

      return [...currentCart, { ...product, quantity }]
    })
  }

  const removeItem = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId))
  }

  const clearCart = () => {
    setCart([])
  }

  const getItemQuantity = (productId) => {
    return cart.find((item) => item.id === productId)?.quantity || 0
  }

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0)
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const value = {
    cart,
    addItem,
    removeItem,
    clearCart,
    getItemQuantity,
    totalQuantity,
    totalPrice,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
