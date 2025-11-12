import React from 'react'
import { Award, Users, Truck, Heart } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Get your food delivered hot and fresh within 30 minutes'
    },
    {
      icon: Award,
      title: 'Best Quality',
      description: 'Partner with top-rated restaurants and food providers'
    },
    {
      icon: Users,
      title: 'Trusted by Millions',
      description: 'Serving happy customers across the country'
    },
    {
      icon: Heart,
      title: 'Customer Care',
      description: '24/7 support to ensure your satisfaction'
    }
  ]

  return (
    <div className="min-h-screen bg-light">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Zomato Clone</h1>
          <p className="text-lg md:text-xl opacity-90">
            Your favorite food delivery platform bringing restaurants closer to you
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Our Story */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Our Story</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Founded in 2020, Zomato Clone started with a simple mission: to connect food lovers with their favorite restaurants. What began as a small project has now grown into a trusted platform serving thousands of customers daily.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We believe in making food delivery convenient, affordable, and accessible to everyone. Our platform partners with restaurants of all sizes to bring diverse cuisines and flavors to your doorstep.
              </p>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop" 
              alt="About us" 
              className="rounded-lg shadow-lg object-cover h-96"
            />
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-2xl font-bold mb-4 text-primary">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To revolutionize the way people order and enjoy food by providing a seamless, reliable, and delightful food delivery experience to every customer.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8">
            <h3 className="text-2xl font-bold mb-4 text-accent">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become the most trusted and preferred food delivery platform in the country, known for quality, innovation, and exceptional customer service.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-4 rounded-full">
                      <Icon size={32} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-12 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-primary mb-2">50K+</p>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-accent mb-2">1000+</p>
              <p className="text-gray-600">Partner Restaurants</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">100K+</p>
              <p className="text-gray-600">Orders Delivered</p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold mb-4">Have Questions?</h2>
          <p className="text-gray-600 mb-6">We'd love to hear from you. Get in touch with us anytime.</p>
          <button className="bg-gradient-to-r from-primary to-accent text-white px-8 py-3 rounded-lg font-bold hover:opacity-90 transition">
            Contact Us
          </button>
        </section>
      </div>
    </div>
  )
}
