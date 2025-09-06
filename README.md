# GoldenCity 🏗️

A modern real estate investment platform that combines traditional property investing with cryptocurrency payments. Built with React and Tailwind CSS, GoldenCity provides an intuitive interface for property investment with blockchain-based transaction capabilities.

## ✨ Features

- **Cryptocurrency Integration** - Secure property transactions using blockchain technology
- **3D Property Visualization** - Interactive Three.js property models
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Dark/Light Mode** - User-preferred theme with system detection
- **Real-time Updates** - Live market data and property information
- **SEO Optimized** - Server-side rendering ready architecture

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn
- MongoDB (for backend functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/goldencity.git
   cd goldencity
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment template
   cp contracts/config/config.env.example contracts/config/config.env
   # Configure your environment variables
   ```

4. **Start Development Server**
   ```bash
   npm start
   ```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
goldencity/
├── public/                          # Static assets
│   ├── models/                      # 3D model files (.glb)
│   ├── favicon.ico                  # Site favicon
│   └── manifest.json               # PWA manifest
├── src/                             # Frontend source code
│   ├── components/                  # React components
│   │   ├── common/                  # Shared components
│   │   │   └── ThemeToggle.jsx     # Dark/light mode toggle
│   │   ├── layout/                  # Layout components
│   │   │   ├── Footer.jsx          # Site footer
│   │   │   └── Navbar.jsx          # Navigation bar
│   │   ├── property/                # Property-specific components
│   │   │   ├── Experience.jsx      # 3D property experience
│   │   │   ├── Overlay.jsx         # Property overlay UI
│   │   │   └── Scene.jsx           # Three.js scene setup
│   │   └── sections/                # Page sections
│   │       └── HeroSection.jsx     # Landing page hero
│   ├── contexts/                    # React contexts
│   │   └── ThemeContext.jsx        # Theme state management
│   ├── pages/                       # Page components
│   │   ├── Home.jsx                # Landing page
│   │   ├── Properties.jsx          # Property listings
│   │   ├── Property3D.jsx          # 3D property viewer
│   │   ├── PropertyDetail.jsx      # Property details
│   │   ├── About.jsx               # About page
│   │   ├── Blog.jsx                # Blog listing
│   │   ├── BlogPost.jsx            # Individual blog post
│   │   ├── FAQ.jsx                 # Frequently asked questions
│   │   ├── Privacy.jsx             # Privacy policy
│   │   └── NotFound.jsx            # 404 error page
│   ├── assets/                      # Static assets
│   ├── App.jsx                      # Main application component
│   ├── App.css                      # Global styles
│   ├── index.js                     # Application entry point
│   └── index.css                    # Base styles
├── contracts/                       # Backend API (Node.js/Express)
│   ├── config/                      # Configuration files
│   ├── controllers/                 # Route controllers
│   ├── middlewares/                 # Custom middleware
│   ├── models/                      # Database models
│   ├── routes/                      # API routes
│   ├── utils/                       # Utility functions
│   └── server.js                    # Express server
├── config-overrides.js             # Webpack configuration overrides
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── package.json                     # Project dependencies
└── Dockerfile                       # Container configuration
```

## 🛠️ Built With

### Frontend
- **[React](https://reactjs.org/)** - Component-based UI framework
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Three.js](https://threejs.org/)** - 3D graphics library
- **[React Three Fiber](https://github.com/pmndrs/react-three-fiber)** - React renderer for Three.js
- **[Framer Motion](https://www.framer.com/motion/)** - Animation library
- **[React Router](https://reactrouter.com/)** - Client-side routing

### Backend
- **[Node.js](https://nodejs.org/)** - JavaScript runtime
- **[Express](https://expressjs.com/)** - Web application framework
- **[MongoDB](https://www.mongodb.com/)** - NoSQL database
- **[Mongoose](https://mongoosejs.com/)** - MongoDB object modeling

### Development Tools
- **[React App Rewired](https://github.com/timarney/react-app-rewired)** - Webpack configuration
- **[ESLint](https://eslint.org/)** - Code linting
- **[PostCSS](https://postcss.org/)** - CSS processing

## 📱 Usage

### Theme Toggle
- **Desktop**: Click the sun/moon icon in the navigation bar
- **Mobile**: Access theme toggle in the mobile menu
- **Keyboard**: Tab to the toggle button and press Enter/Space

### 3D Property Viewer
1. Navigate to Properties page
2. Select a property with 3D model available
3. Use mouse/touch to rotate and zoom the 3D model
4. Click hotspots for detailed information

### Property Investment
1. Browse available properties
2. Connect your cryptocurrency wallet
3. Review property details and projections
4. Complete investment through secure blockchain transaction

## 🧪 Testing

```bash
# Run test suite
npm test

# Note: Current package.json scripts need to be updated for proper testing
# The current scripts all run the same command (server + frontend)
```

## 🚀 Deployment

### Production Build
```bash
# Note: Current build script needs to be updated
# Currently runs development server instead of building
npm run build
```

### Docker Deployment
```bash
# Build Docker image
docker build -t goldencity .

# Run container
docker run -p 3000:3000 goldencity
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project does not currently include a license file. Please add appropriate licensing before distribution.

## 🙏 Acknowledgments

Special thanks to the Arrived.com team for inspiration and the React/Tailwind CSS communities for their continued support and resources.
