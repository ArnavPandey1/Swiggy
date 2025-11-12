import React from 'react'
import RestaurantCard from '../components/RestaurantCard'
import { useNavigate } from 'react-router-dom'

export default function Restaurants(){
  const navigate = useNavigate()
  const restaurants = Array.from({length:9}).map((_,i)=>{
    const images = [
      'https://images.unsplash.com/photo-1585867741668-629b3ad33513?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1585521537806-6f3ee90ebf4f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=600&fit=crop'
    ]
    return {id:i+1,name:`${['Tandoori','Pasta','Sushi','Burger','Pizza','Chinese','Mexican','Vegan','Thai'][i]} ${['Palace','House','Corner','King','Studio','Garden','Kitchen','Cafe','Street'][i]}`, image:images[i], rating:4.3 + (i%3)*0.1, cuisines:['Multi-cuisine'], deliveryTime:`${20+i} mins`, minOrder:150+(i*20)}
  })

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">All Restaurants</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map(r=> <RestaurantCard key={r.id} r={r} onClick={()=>navigate(`/restaurant/${r.id}`)} />)}
      </div>
    </div>
  )
}
