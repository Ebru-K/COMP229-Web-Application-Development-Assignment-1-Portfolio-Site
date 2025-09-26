/**
 * File name: Footer.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Footer Component - This creates the bottom section of every page
 * It includes social media links, copyright information, and student details
 * The footer is responsive and adapts to both dark and light themes
 */

// Import React library for creating the component
import React from 'react';

// Import Framer Motion for smooth hover animations
import { motion } from 'framer-motion';

// Import icons from Lucide React icon library
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

// Import our custom theme hook to access dark/light mode
import { useTheme } from '../App';

// Define the Footer component as a React Functional Component
const Footer: React.FC = () => {
  // Get the current theme (dark or light mode) from our context
  const { darkMode } = useTheme();

  // Configuration array for social media links
  
  const socialLinks = [
    { 
      icon: Github,                           // GitHub icon component
      href: 'https://github.com/Ebru-K',                    // GitHub profile URL
      label: 'GitHub'                        // Accessibility label and tooltip text
    },
    { 
      icon: Linkedin,                        // LinkedIn icon component
      href: 'https://www.linkedin.com/in/ebru-kara-/',      // LinkedIn profile URL
      label: 'LinkedIn'                      // Accessibility label and tooltip text
    },
    { 
      icon: Mail,                            // Email icon component
      href: 'mailto:ebrukara.eem@gmail.com',  // Email link that opens default email client
      label: 'Email'                         // Accessibility label and tooltip text
    },
  ];

  // Return JSX for the footer
  return (
    // Main footer element with dynamic styling based on theme
    <footer className={`border-t transition-colors duration-300 ${
      darkMode 
        ? 'bg-gray-900 border-gray-700 text-gray-300'  // Dark theme colors
        : 'bg-white border-gray-200 text-gray-600'     // Light theme colors
    }`}>
      
      {/* Container for footer content with max width and padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main footer content - flexbox layout */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Social Links Section - Left side on desktop */}
          <div className="flex items-center space-x-4">
            {/* Label for social links */}
            <span className="text-sm font-medium">Connect with me:</span>
            
            {/* Container for social media icons */}
            <div className="flex space-x-2">
              {/* Map through social links array to create clickable icons */}
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}              // Unique key for React list rendering
                  href={social.href}              // Link destination
                  whileHover={{ 
                    scale: 1.1,                   // Grow slightly on hover
                    y: -2                         // Move up slightly on hover
                  }}
                  whileTap={{ scale: 0.9 }}       // Shrink slightly when clicked
                  className={`p-2 rounded-lg transition-colors ${
                    darkMode
                      ? 'hover:bg-gray-800 text-gray-400 hover:text-purple-400'  // Dark theme hover colors
                      : 'hover:bg-gray-100 text-gray-600 hover:text-purple-600'  // Light theme hover colors
                  }`}
                  aria-label={social.label}       // Accessibility label for screen readers
                  target={social.href.startsWith('http') ? '_blank' : undefined}      // Open external links in new tab
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}  // Security attributes for external links
                >
                  {/* Render the social media icon */}
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Copyright Section - Right side on desktop */}
          <div className="flex items-center space-x-2 text-sm">
            {/* Copyright text */}
            <span>© 2025 Ebru Kara.</span>
          </div>
        </div>

        {/* Additional Footer Information - Student and course details */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-center text-sm">
            {/* Academic information with dynamic text color based on theme */}
            <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
              Student ID: 301219715 | COMP229 - Web Application Development | Assignment 1
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Export the Footer component so it can be imported and used in other files
export default Footer;