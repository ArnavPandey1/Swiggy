import React from 'react'
import { useParams } from 'react-router-dom'
import { Plus, Minus, Trash2 } from 'lucide-react'
import MenuCard from '../components/MenuCard'
import { useCart } from '../context/CartContext'

export default function RestaurantDetail(){
  const {id} = useParams()
  const { cart, addItem, removeItem, updateQty } = useCart()

  const restaurant = {id, name:'Tandoori Flames', image:'https://images.unsplash.com/photo-1585867741668-629b3ad33513?w=1200&h=600&fit=crop', rating:4.5, cuisines:['Indian','BBQ'], address:'123 Food Street'}
  const menu = [
    {id:1,name:'Butter Chicken', description:'Creamy tomato gravy', price:249, img:'https://images.unsplash.com/photo-1603894791726-36bfd957e2ae?w=600&fit=crop'},
    {id:2,name:'Paneer Tikka', description:'Smoky cubes of paneer', price:199, img:'https://images.unsplash.com/photo-1574894372033-dc3c5b97e906?w=600&fit=crop'},
    {id:3,name:'Garlic Naan', description:'Soft flatbread with butter', price:49, img:'https://images.unsplash.com/photo-1585868841830-94d4fdac5f18?w=600&fit=crop'},
    {id:4,name:'Tandoori Chicken', description:'Spiced grilled chicken', price:299, img:'https://images.unsplash.com/photo-1599599810694-b5ac4dd26eae?w=600&fit=crop'},
    {id:5,name:'Biryani', description:'Fragrant rice with meat', price:349, img:'https://images.unsplash.com/photo-1596040514750-474769e43db7?w=600&fit=crop'}
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <img src={restaurant.image} className="w-full h-64 object-cover rounded-lg mb-6" alt="" />
          <h1 className="text-2xl font-bold mb-2">{restaurant.name}</h1>
          <p className="text-sm text-gray-600 mb-6">{restaurant.cuisines.join(', ')} • {restaurant.address}</p>

          <h2 className="text-xl font-semibold mb-4">Menu</h2>
          <div className="space-y-4">
            {menu.map(item=> (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex items-center justify-between">
                <div className="p-4 flex-1">
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                {item.img && <img src={item.img} alt={item.name} className="w-24 h-24 object-cover" />}
                <div className="flex flex-col items-center gap-2 p-4">
                  <span className="font-bold">₹{item.price}</span>
                  {cart.find(c => c.id === item.id) ? (
                    <div className="flex items-center gap-2 bg-primary bg-opacity-10 rounded px-2 py-1">
                      <button onClick={() => updateQty(item.id, cart.find(c => c.id === item.id).qty - 1)} className="p-1">
                        <Minus size={16} className="text-primary" />
                      </button>
                      <span className="w-6 text-center font-semibold">{cart.find(c => c.id === item.id).qty}</span>
                      <button onClick={() => addItem(item)} className="p-1">
                        <Plus size={16} className="text-primary" />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => addItem(item)} className="btn-primary text-sm">Add</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="bg-white rounded-lg shadow p-4 sticky top-24">
          <h3 className="font-bold mb-4 text-lg">Your Order</h3>
          {cart.length === 0 ? (
            <p className="text-gray-600 text-center py-6">Add items to your cart</p>
          ) : (
            <div>
              <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                {cart.map(item=> (
                  <div key={item.id} className="flex justify-between items-center border-b pb-2">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">₹{item.price} x {item.qty}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">₹{item.qty * item.price}</p>
                      <button onClick={() => removeItem(item.id)} className="text-red-600 text-xs hover:text-red-800">
                        <Trash2 size={14} className="inline" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-3">
                <div className="flex justify-between font-bold text-lg mb-3">
                  <span>Total:</span>
                  <span className="text-primary">₹{cart.reduce((sum, item) => sum + (item.price * item.qty), 0)}</span>
                </div>
                <button className="btn-primary w-full">Checkout</button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
