# EduEventra - Enterprise Event Management Platform

A professional, corporate-style React.js landing page for an Inter-College Event Discovery & Management SaaS platform.

## 🚀 Features

- **Sticky Navigation Bar** with role selection dropdown
- **Hero Section** with gradient background and CTA buttons
- **Advanced Filters** - Search by name, filter by college and event type
- **Event Cards Grid** - Professional card layout with hover effects
- **Interactive Map** - React Leaflet integration showing event locations
- **Responsive Footer** - Complete with social links and contact info
- **Fully Responsive** - Mobile, tablet, and desktop optimized

## 🛠️ Tech Stack

- **React.js** (Functional Components + Hooks)
- **Tailwind CSS** for styling
- **React Router DOM** for routing
- **React Leaflet** for map integration
- **Vite** for build tooling

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky header with login & role dropdown
│   ├── Hero.jsx            # Hero section with gradient background
│   ├── Filters.jsx         # Search and filter functionality
│   ├── EventCard.jsx       # Individual event card component
│   ├── MapView.jsx         # Interactive map with markers
│   └── Footer.jsx          # Footer with links and social media
├── pages/
│   └── LandingPage.jsx     # Main landing page integrating all components
├── data/
│   └── events.js           # Dummy event data
├── App.jsx                 # Main app with routing
├── main.jsx                # Entry point
└── index.css               # Global styles with Tailwind
```

## 🎨 Design Features

- **Corporate Blue + Dark Theme**
- **Gradient Backgrounds**
- **Smooth Transitions & Animations**
- **Professional Typography** (Inter font)
- **Card Hover Effects**
- **Shadow on Scroll Navigation**
- **Clean Spacing & Layout**

## 📦 Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Run Development Server**
```bash
npm run dev
```

3. **Build for Production**
```bash
npm run build
```

4. **Preview Production Build**
```bash
npm run preview
```

## 🗺️ Map Integration

The project uses **React Leaflet** with OpenStreetMap tiles. Each event has coordinates that display as markers on the map. Clicking a marker shows:
- Event title
- College name
- Location

## 🎯 Key Components

### Navbar
- Sticky header with shadow on scroll
- Logo with gradient text
- Role selection dropdown (Organiser/Participant)
- Login button with gradient

### Hero Section
- Large heading with gradient text
- Subheading
- Two CTA buttons
- Animated background elements
- Scroll indicator

### Filters
- Search bar for event names
- College dropdown filter
- Event category dropdown filter
- Clear filters button
- Real-time filtering with useState

### Event Cards
- Event image with hover zoom
- Category badge with color coding
- Event title and college name
- Date and location with icons
- View Details button

### Map View
- Interactive Leaflet map
- Markers for each event location
- Popup with event details
- Responsive container

### Footer
- About section
- Quick links
- Contact information
- Social media icons
- Copyright notice

## 🎨 Color Scheme

- **Primary**: Blue (#3B82F6)
- **Secondary**: Cyan (#06B6D4)
- **Background**: Slate-900 (#0F172A)
- **Cards**: Slate-800 (#1E293B)
- **Text**: White & Gray variants

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Customization

### Adding New Events
Edit `src/data/events.js` and add new event objects with:
- id, title, college, category, date, location, image, coordinates

### Changing Colors
Modify Tailwind classes in components or extend theme in `tailwind.config.js`

### Adding New Categories
Update the categories array in `Filters.jsx` and add corresponding colors in `EventCard.jsx`

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Built with ❤️ for EduEventra
