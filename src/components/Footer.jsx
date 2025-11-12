import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-dark text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-8 text-center">
        <p className="text-sm">© {new Date().getFullYear()} Zomato Clone. Built with React & Tailwind.</p>
      </div>
    </footer>
  )
}
