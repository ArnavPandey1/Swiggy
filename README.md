# Zomato Clone (Frontend)

A fully-featured Zomato-like frontend built with **React** and **Tailwind CSS**. This includes Home, Restaurants, Restaurant detail (menu), Cart, Profile, About, Sign In, and Sign Up pages with complete navigation.

## Features

✨ **Complete Pages:**
- Home - Featured restaurants & testimonials
- Restaurants - All restaurants grid
- Restaurant Detail - Menu with cart functionality
- Cart - Full order management
- Profile - User profile page
- About - Company information
- Sign In - Login form
- Sign Up - Registration form

🎨 **Styling & UX:**
- Tailwind CSS with custom theme (primary: #E53935, accent: #FF7043)
- Fully responsive design (mobile, tablet, desktop)
- Gradient UI elements and smooth transitions

📱 **Navigation:**
- React Router v6 for SPA navigation
- Complete navbar with desktop & mobile menu
- All pages properly linked and routed

🛒 **Cart Management:**
- Global state with CartContext API
- Add/remove items with quantity controls
- Real-time cart count in navbar
- Order summary with tax & delivery fee calculation

🎯 **Components:**
- Header - Navigation bar with search
- Footer - Simple footer
- RestaurantCard - Restaurant display
- MenuCard - Menu item card
- Testimonials - Customer reviews section
- Hero - Hero banner

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5174` (or next available port)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── RestaurantCard.jsx
│   ├── MenuCard.jsx
│   └── Testimonials.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── Restaurants.jsx
│   ├── RestaurantDetail.jsx
│   ├── Cart.jsx
│   ├── Profile.jsx
│   ├── About.jsx
│   ├── SignIn.jsx
│   └── SignUp.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## Technologies Used

- **React 18** - UI library
- **React Router v6** - Navigation
- **Tailwind CSS v3.4.0** - Styling
- **Vite v5.0.0** - Build tool
- **Lucide React v0.294.0** - Icons
- **Context API** - State management

## Notes

- This is a UI-focused frontend. Integrate with a backend API for real data persistence
- Images are sourced from Unsplash
- Cart state is managed locally using React Context
- Authentication is form-only (no backend integration yet)

## Future Enhancements

- Backend API integration
- Real authentication system
- Order history & tracking
- Payment gateway integration
- Wishlist/Favorites feature
- Search & filtering functionality
- User reviews & ratings

---

Enjoy building! 🚀
