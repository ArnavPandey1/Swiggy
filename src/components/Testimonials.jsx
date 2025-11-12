import React from 'react'
import { Star } from 'lucide-react'

export default function Testimonials(){
  const testimonials = [
    {
      id: 1,
      name: 'Priya Singh',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Amazing food delivery service! Orders arrive on time and food is always fresh. Highly recommended!',
      role: 'Food Enthusiast'
    },
    {
      id: 2,
      name: 'Raj Patel',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Great variety of restaurants and super fast delivery. The app is very user-friendly too!',
      role: 'Regular Customer'
    },
    {
      id: 3,
      name: 'Ananya Verma',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Best food delivery platform! Love the discounts and offers. Never disappoint!',
      role: 'Loyal User'
    },
    {
      id: 4,
      name: 'Arjun Kumar',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      rating: 5,
      text: 'Excellent customer service and reliable delivery. My go-to app for food ordering!',
      role: 'Business Professional'
    }
  ]

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">What Our Customers Say</h2>
          <p className="text-gray-600 text-lg">Join thousands of happy customers who love our service</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array(testimonial.rating).fill(0).map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>

              {/* User Info */}
              <div className="flex items-center gap-3">
                <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
