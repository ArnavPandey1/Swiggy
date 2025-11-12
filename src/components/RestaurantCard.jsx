import React from 'react'
import { Star } from 'lucide-react'

export default function RestaurantCard({r, onClick}){
  return (
    <div className="card cursor-pointer hover:scale-105 transition" onClick={onClick}>
      <div className="h-44 bg-gray-200 overflow-hidden">
        <img src={r.image} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg">{r.name}</h3>
          <div className="flex items-center gap-1 text-green-600">
            <Star size={14} /> <span className="font-semibold">{r.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">{r.cuisines.join(', ')}</p>
        <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
          <span>{r.deliveryTime}</span>
          <span>₹{r.minOrder} min</span>
        </div>
      </div>
    </div>
  )
}
