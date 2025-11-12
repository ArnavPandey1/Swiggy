import React, { createContext, useContext, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addItem = (item) => {
    setCart(prevCart => {
      const existing = prevCart.find(c => c.id === item.id)
      if (existing) {
        return prevCart.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      }
      return [...prevCart, { ...item, qty: 1 }]
    })
  }

  const removeItem = (itemId) => {
    setCart(prevCart => prevCart.filter(c => c.id !== itemId))
  }

  const updateQty = (itemId, qty) => {
    if (qty <= 0) {
      removeItem(itemId)
    } else {
      setCart(prevCart => prevCart.map(c => c.id === itemId ? { ...c, qty } : c))
    }
  }

  const clearCart = () => {
    setCart([])
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0)
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, updateQty, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be inside CartProvider')
  return context
}
