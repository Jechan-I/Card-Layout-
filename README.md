# Flexible Card Layouts

A React application demonstrating flexible card layouts and component composition patterns using the `children` prop.

## 🎯 Project Overview

This project showcases different types of card components in a responsive grid layout:

- **User Profile Cards** - Display user information with avatars and bios
- **Pricing Tier Cards** - Show subscription plans with features and pricing
- **Announcement Cards** - Feature updates and news with gradient backgrounds
- **Image Cards** - Visual content cards with text overlays
- **Weather Cards** - Weather information with forecast data

## ✨ Features

- **Responsive Design** - Adapts from mobile to desktop with CSS Grid
- **Component Composition** - Reusable `Card` component with `children` prop
- **Modern Styling** - Clean, modern UI with hover effects and shadows
- **Flexible Layouts** - Different card sizes and spanning options
- **Interactive Elements** - Buttons with hover states and featured badges

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Jechan-I/Card-Layout-.git
cd card-layout-project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint to check for code issues

## 🏗️ Architecture

### Component Structure

```
App.jsx
├── Card (Reusable wrapper component)
├── UserProfile
├── PricingTier
├── UserProfileCard (Card + UserProfile)
├── PricingTierCard (Card + PricingTier)
├── WeatherCard (Card + Weather content)
└── AnnouncementCard (Card + Announcement content)
```

### Key Concepts Demonstrated

- **Component Composition** - Using the `children` prop for flexible layouts
- **Prop Drilling** - Passing data down through component hierarchy
- **Responsive Grid** - CSS Grid with breakpoints for different screen sizes
- **CSS-in-JS** - Inline styles with the StyleInjector component

## 📱 Responsive Breakpoints

- **Mobile** (< 768px): Single column layout
- **Tablet** (768px+): Two column grid
- **Desktop** (1024px+): Three column grid
- **Large Desktop** (1280px+): Four column grid

## 🎨 Styling

The project uses vanilla CSS with:
- CSS Grid for responsive layouts
- CSS Custom Properties for consistent spacing
- Modern CSS features (flexbox, gradients, shadows)
- Mobile-first responsive design

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
