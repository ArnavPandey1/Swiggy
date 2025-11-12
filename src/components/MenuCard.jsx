import React from 'react'

export default function MenuCard({item, onAdd}){
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex items-center justify-between">
      <div className="p-4 flex-1">
        <h4 className="font-semibold">{item.name}</h4>
        <p className="text-sm text-gray-600">{item.description}</p>
      </div>
      {item.img && <img src={item.img} alt={item.name} className="w-24 h-24 object-cover" />}
      <div className="flex flex-col items-end gap-2 p-4">
        <span className="font-bold">₹{item.price}</span>
        <button onClick={()=>onAdd(item)} className="btn-primary">Add</button>
      </div>
    </div>
  )
}
