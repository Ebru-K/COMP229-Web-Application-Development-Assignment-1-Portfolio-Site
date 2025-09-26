/**
 * File name: App.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Main Application Component - This is the root component that manages the entire application
 * It handles routing (navigation between pages), theme context (dark/light mode), and global layout
 */

// Import React library and specific hooks we need
import React, { createContext, useContext, useState, useEffect } from 'react';

// Import React Router components for navigation between pages
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import Framer Motion for smooth animations and page transitions
import { motion, AnimatePresence } from 'framer-motion';

// Import all our custom page components (each represents a different page)
import Navbar from './components/Navbar';        // Navigation bar at the top
import Footer from './components/Footer';        // Footer at the bottom
import ChatWidget from './components/ChatWidget'; // Floating chat widget
import Home from './pages/Home';                 // Home page component
import About from './pages/About';               // About page component
import Projects from './pages/Projects';         // Projects page component
import Services from './pages/Services';         // Services page component
import Contact from './pages/Contact';           // Contact page component

// Define the structure of our Theme Context using TypeScript interface
// This tells TypeScript what properties our theme context should have
interface ThemeContextType {
  darkMode: boolean;           // Whether dark mode is currently active
  toggleDarkMode: () => void;  // Function to switch between dark and light mode
}

// Create a React Context for managing dark/light theme across the entire app
// Context allows us to share data between components without passing props down manually
const ThemeContext = createContext<ThemeContextType>({
  darkMode: false,           // Default to light mode
  toggleDarkMode: () => {},  // Empty function as default
});

// Create a custom hook to easily access theme context in any component
// This is a common React pattern - creating custom hooks for reusable logic
export const useTheme = () => useContext(ThemeContext);

// Main App component - this is the root of our entire application
function App() {
  // State management for dark mode using React's useState hook
  // useState returns [currentValue, functionToUpdateValue]
  const [darkMode, setDarkMode] = useState(() => {
    // Initialize dark mode from localStorage (browser storage)
    // This preserves the user's theme preference between sessions
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false; // Parse saved value or default to false
  });

  // Function to toggle between dark and light mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode); // Set to opposite of current value
  };

  // useEffect hook runs side effects (code that affects things outside the component)
  // This effect runs whenever darkMode changes
  useEffect(() => {
    // Save the current theme preference to localStorage
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    
    // Add or remove 'dark' class from HTML element for Tailwind CSS dark mode
    if (darkMode) {
      document.documentElement.classList.add('dark');    // Enable dark mode styles
    } else {
      document.documentElement.classList.remove('dark'); // Enable light mode styles
    }
  }, [darkMode]); // Dependency array - effect runs when darkMode changes

  // Animation variants for smooth page transitions using Framer Motion
  // These define how pages should animate when entering/leaving
  const pageVariants = {
    initial: { opacity: 0, y: 20 },  // Start invisible and slightly below
    in: { opacity: 1, y: 0 },        // End fully visible at normal position
    out: { opacity: 0, y: -20 }      // Exit invisible and slightly above
  };

  // Transition configuration for page animations
  const pageTransition = {
    type: 'tween',        // Type of animation (smooth transition)
    ease: 'anticipate',   // Easing function for natural movement
    duration: 0.5         // Animation duration in seconds
  };

  // Return JSX (JavaScript XML) - this is what gets rendered to the screen
  return (
    // Provide theme context to all child components
    // Any component inside can access darkMode and toggleDarkMode
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {/* Router component enables navigation between different pages */}
      <Router>
        {/* Main container div with dynamic styling based on theme */}
        <div className={`min-h-screen transition-colors duration-300 ${
          darkMode 
            ? 'bg-gray-900 text-white'   // Dark theme colors
            : 'bg-gray-50 text-gray-900' // Light theme colors
        }`}>
          
          {/* Navigation Bar - Fixed at top of screen */}
          <Navbar />
          
          {/* Main Content Area with Page Transitions */}
          {/* pt-20 adds padding-top to account for fixed navbar */}
          <main className="pt-20">
            {/* AnimatePresence enables exit animations when components unmount */}
            <AnimatePresence mode="wait">
              {/* Routes component defines which component to show for each URL */}
              <Routes>
                {/* Each Route maps a URL path to a component */}
                {/* Home page route - shows when URL is "/" */}
                <Route path="/" element={
                  <motion.div
                    key="home"                    // Unique key for animation
                    initial="initial"             // Starting animation state
                    animate="in"                  // Animation when component enters
                    exit="out"                    // Animation when component exits
                    variants={pageVariants}       // Animation definitions
                    transition={pageTransition}   // Animation timing
                  >
                    <Home />
                  </motion.div>
                } />
                
                {/* About page route - shows when URL is "/about" */}
                <Route path="/about" element={
                  <motion.div
                    key="about"
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <About />
                  </motion.div>
                } />
                
                {/* Projects page route - shows when URL is "/projects" */}
                <Route path="/projects" element={
                  <motion.div
                    key="projects"
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Projects />
                  </motion.div>
                } />
                
                {/* Services page route - shows when URL is "/services" */}
                <Route path="/services" element={
                  <motion.div
                    key="services"
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Services />
                  </motion.div>
                } />
                
                {/* Contact page route - shows when URL is "/contact" */}
                <Route path="/contact" element={
                  <motion.div
                    key="contact"
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                  >
                    <Contact />
                  </motion.div>
                } />
              </Routes>
            </AnimatePresence>
          </main>
          
          {/* Footer Component - appears at bottom of every page */}
          <Footer />
          
          {/* Global Chat Widget - floating chat button available on all pages */}
          <ChatWidget />
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

// Export the App component so it can be imported and used in other files
export default App;