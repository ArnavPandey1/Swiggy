import React from 'react'

export default function Hero(){
  return (
    <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2">Discover the best food & drinks in your city</h1>
        <p className="mb-6 opacity-90">Explore restaurants, cafes and home cooks near you.</p>
        <div className="mt-4 flex gap-3">
          <input placeholder="Search for cuisine or restaurant" className="flex-1 px-4 py-3 rounded-lg" />
          <button className="btn-primary">Search</button>
        </div>
      </div>
    </div>
  )
}
