import React from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ArrowLeft } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart(){
  const { cart, removeItem, updateQty, total, clearCart } = useCart()

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="text-5xl mb-4">🛒</div>
          <p className="text-gray-600 mb-6 text-lg">Your cart is empty</p>
          <Link to="/restaurants" className="btn-primary inline-block">Browse Restaurants</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/restaurants" className="text-primary hover:text-accent">
          <ArrowLeft size={24} />
        </Link>
        <h1 className="text-3xl font-bold">Your Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
              {item.img && <img src={item.img} alt={item.name} className="w-20 h-20 rounded object-cover" />}
              <div className="flex-1 mx-4">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-sm text-gray-600">₹{item.price} each</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-gray-100 rounded px-3 py-2">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="hover:text-primary">
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-semibold">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="hover:text-primary">
                    <Plus size={16} />
                  </button>
                </div>
                <span className="font-bold w-20 text-right">₹{item.qty * item.price}</span>
                <button onClick={() => removeItem(item.id)} className="text-red-600 hover:text-red-800">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow p-6 h-fit sticky top-24">
          <h2 className="font-bold text-lg mb-4">Order Summary</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold">₹{total}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Delivery</span>
              <span className="font-semibold">₹50</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Tax (5%)</span>
              <span className="font-semibold">₹{Math.round(total * 0.05)}</span>
            </div>
          </div>
          <div className="border-t pt-4 mb-4">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">₹{total + 50 + Math.round(total * 0.05)}</span>
            </div>
          </div>
          <button className="btn-primary w-full mb-2">Proceed to Checkout</button>
          <button onClick={clearCart} className="w-full border-2 border-primary text-primary px-4 py-2 rounded-lg font-semibold hover:bg-red-50">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  )
}
