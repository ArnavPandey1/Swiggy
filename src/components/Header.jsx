import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, Menu, X, ChefHat } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Header(){
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()
  
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md">
              <ChefHat size={24} />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-dark">Zomato</h1>
              <p className="text-xs text-gray-500">Eat Better Live Better</p>
            </div>
          </Link>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:block flex-1 mx-6 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                placeholder="Search restaurants or dishes" 
                className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition" 
              />
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 mx-6">
            <Link to="/" className="text-dark font-semibold hover:text-primary transition">
              Home
            </Link>
            <Link to="/restaurants" className="text-dark font-semibold hover:text-primary transition">
              Restaurants
            </Link>
            <Link to="/about" className="text-dark font-semibold hover:text-primary transition">
              About
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative hover:text-primary transition md:flex items-center gap-2 hidden">
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link to="/signin" className="hidden sm:inline-block px-4 py-2 text-primary font-semibold hover:text-accent transition">
              Sign In
            </Link>
            
            <Link to="/signup" className="hidden sm:inline-block px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg transition">
              Sign Up
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mb-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input 
              placeholder="Search restaurants" 
              className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary text-sm" 
            />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {open && (
          <div className="md:hidden bg-white border-t-2 border-gray-100 pt-3 -mx-4 px-4 pb-3 animate-in">
            <nav className="space-y-2">
              <Link to="/" className="block px-4 py-2 hover:bg-gray-100 rounded-lg transition font-semibold">
                🏠 Home
              </Link>
              <Link to="/restaurants" className="block px-4 py-2 hover:bg-gray-100 rounded-lg transition font-semibold">
                🍽️ Restaurants
              </Link>
              <Link to="/about" className="block px-4 py-2 hover:bg-gray-100 rounded-lg transition font-semibold">
                📚 About
              </Link>
              <Link to="/cart" className="block px-4 py-2 hover:bg-gray-100 rounded-lg transition font-semibold">
                🛒 Cart ({itemCount})
              </Link>
              <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 rounded-lg transition font-semibold">
                👤 Profile
              </Link>
              <hr className="my-3 border-gray-200" />
              <Link to="/signin" className="block px-4 py-2 text-primary font-semibold hover:bg-gray-100 rounded-lg transition">
                🔑 Sign In
              </Link>
              <Link to="/signup" className="block px-4 py-2 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:shadow-lg transition text-center">
                ✨ Sign Up
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
