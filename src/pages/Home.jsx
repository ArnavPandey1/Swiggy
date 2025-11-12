import React from 'react'
import Hero from '../components/Hero'
import RestaurantCard from '../components/RestaurantCard'
import Testimonials from '../components/Testimonials'
import { useNavigate } from 'react-router-dom'

export default function Home(){
  const navigate = useNavigate()
  const restaurants = [
    {id:1, name:'Tandoori Flames', image:'https://images.unsplash.com/photo-1585867741668-629b3ad33513?w=800&h=600&fit=crop', rating:4.5, cuisines:['Indian','Biryani'], deliveryTime:'30 mins', minOrder:200},
    {id:2, name:'Pasta Palace', image:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop', rating:4.7, cuisines:['Italian','Pasta'], deliveryTime:'25 mins', minOrder:250},
    {id:3, name:'Sushi World', image:'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop', rating:4.8, cuisines:['Japanese','Sushi'], deliveryTime:'35 mins', minOrder:400}
  ]

  return (
    <div>
      <Hero />
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Popular Near You</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurants.map(r=> (
            <RestaurantCard key={r.id} r={r} onClick={()=>navigate(`/restaurant/${r.id}`)} />
          ))}
        </div>
      </section>

      <Testimonials />
    </div>
  )
}
