/**
 * File name: Navbar.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Navigation Component - This component creates the top navigation bar
 * It handles site navigation, displays the logo, and includes a theme toggle button
 * It's responsive and works on both desktop and mobile devices
 */

// Import React and useState hook for managing component state
import React, { useState } from 'react';

// Import React Router components for navigation
import { Link, useLocation } from 'react-router-dom';

// Import Framer Motion for smooth animations
import { motion } from 'framer-motion';

// Import icons from Lucide React (a popular icon library)
import { Menu, X, Sun, Moon, Hexagon } from 'lucide-react';

// Import our custom theme hook from App.tsx
import { useTheme } from '../App';

// Define the Navbar component as a React Functional Component
const Navbar: React.FC = () => {
  // State to track if mobile menu is open or closed
  // useState returns [currentValue, functionToUpdateValue]
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Get theme functions from our context (defined in App.tsx)
  const { darkMode, toggleDarkMode } = useTheme();
  
  // Get current location (URL) to highlight active page
  const location = useLocation();

  // Configuration array for navigation items
  // This makes it easy to add/remove/modify navigation links
  const navItems = [
    { name: 'Home', path: '/' },           // Home page link
    { name: 'About', path: '/about' },     // About page link
    { name: 'Projects', path: '/projects' }, // Projects page link
    { name: 'Services', path: '/services' }, // Services page link
    { name: 'Contact', path: '/contact' },   // Contact page link
  ];

  // Helper function to check if current page matches the given path
  // This is used to highlight the active navigation item
  const isActivePage = (path: string) => location.pathname === path;

  // Return JSX for the navigation bar
  return (
    // Main navigation element with fixed positioning and backdrop blur
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-900/95 backdrop-blur-md border-gray-700'  // Dark theme styling
        : 'bg-white/95 backdrop-blur-md border-gray-200'     // Light theme styling
    } border-b`}>
      
      {/* Container for navigation content with max width and padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Flex container for navbar items */}
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section - Left side of navbar */}
          <Link to="/" className="flex items-center space-x-2 group">
            {/* Animated logo icon */}
            <motion.div
              whileHover={{ rotate: 360 }}  // Rotate 360 degrees on hover
              transition={{ duration: 0.5 }} // Animation duration
              className="relative"
            >
              {/* Hexagon icon with dynamic coloring based on theme */}
              <Hexagon className={`w-8 h-8 ${
                darkMode ? 'text-purple-400' : 'text-purple-600'
              }`} fill="currentColor" />
              
              {/* Initials inside the hexagon */}
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                EK
              </span>
            </motion.div>
            
            {/* Logo text - hidden on small screens */}
            <div className="hidden sm:block">
              {/* Main name with gradient text */}
              <h1 className={`text-xl font-bold bg-gradient-to-r ${
                darkMode 
                  ? 'from-purple-400 to-pink-400'  // Dark theme gradient
                  : 'from-purple-600 to-pink-600'  // Light theme gradient
              } bg-clip-text text-transparent`}>
                Ebru Kara
              </h1>
              
              {/* Subtitle */}
              <p className={`text-xs ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Full Stack Developer
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Menu - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Map through navigation items to create links */}
            {navItems.map((item) => (
              <Link
                key={item.name}  // Unique key for React list rendering
                to={item.path}   // Navigation destination
                className={`px-4 py-2 rounded-lg transition-all duration-300 relative ${
                  isActivePage(item.path)
                    ? darkMode
                      ? 'text-purple-400 bg-purple-400/10'  // Active item styling (dark)
                      : 'text-purple-600 bg-purple-600/10'  // Active item styling (light)
                    : darkMode
                      ? 'text-gray-300 hover:text-purple-400 hover:bg-purple-400/5'  // Inactive hover (dark)
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-600/5'  // Inactive hover (light)
                }`}
              >
                {item.name}
                
                {/* Active page indicator - animated underline */}
                {isActivePage(item.path) && (
                  <motion.div
                    layoutId="activeTab"  // Shared layout ID for smooth transitions
                    className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                      darkMode ? 'bg-purple-400' : 'bg-purple-600'
                    }`}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Right side controls - Theme toggle and mobile menu */}
          <div className="flex items-center space-x-2">
            
            {/* Dark Mode Toggle Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}  // Slightly grow on hover
              whileTap={{ scale: 0.95 }}    // Slightly shrink when clicked
              onClick={toggleDarkMode}      // Call theme toggle function
              className={`p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'text-yellow-400 hover:bg-yellow-400/10'  // Dark mode styling
                  : 'text-gray-600 hover:bg-gray-100'         // Light mode styling
              }`}
              aria-label="Toggle dark mode"  // Accessibility label for screen readers
            >
              {/* Show Sun icon in dark mode, Moon icon in light mode */}
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </motion.button>

            {/* Mobile Menu Toggle - Only visible on mobile */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}  // Toggle mobile menu state
                className={`p-2 rounded-lg ${
                  darkMode ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-100'
                }`}
                aria-label="Toggle mobile menu"  // Accessibility label
              >
                {/* Show X icon when menu is open, hamburger menu when closed */}
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu - Animated dropdown */}
        <motion.div
          initial={false}  // Don't animate on first render
          animate={{ 
            height: isMenuOpen ? 'auto' : 0,      // Expand/collapse height
            opacity: isMenuOpen ? 1 : 0           // Fade in/out
          }}
          transition={{ duration: 0.3 }}  // Animation duration
          className="md:hidden overflow-hidden"  // Hidden on desktop, overflow hidden for animation
        >
          {/* Mobile menu content */}
          <div className="py-4 space-y-2">
            {/* Map through navigation items for mobile menu */}
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}  // Close menu when item is clicked
                className={`block px-4 py-3 rounded-lg transition-colors ${
                  isActivePage(item.path)
                    ? darkMode
                      ? 'text-purple-400 bg-purple-400/10 border-l-4 border-purple-400'  // Active styling with left border
                      : 'text-purple-600 bg-purple-600/10 border-l-4 border-purple-600'
                    : darkMode
                      ? 'text-gray-300 hover:text-purple-400 hover:bg-purple-400/5'  // Inactive hover styling
                      : 'text-gray-700 hover:text-purple-600 hover:bg-purple-600/5'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

// Export the component so it can be imported in other files
export default Navbar;