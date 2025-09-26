/**
 * File name: Home.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Home Page Component - This is the main landing page of the portfolio
 * It includes a welcome message, mission statement, call-to-action buttons,
 * and showcases key skills and achievements to attract recruiters
 */

// Import React library for creating the component
import React from 'react';

// Import React Router Link component for navigation
import { Link } from 'react-router-dom';

// Import Framer Motion for smooth animations and transitions
import { motion } from 'framer-motion';

// Import icons from Lucide React icon library
import { ArrowRight, Code, Palette, Rocket, ChevronDown, Brain, Cpu, Zap, Award } from 'lucide-react';

// Import our custom theme hook and components
import { useTheme } from '../App';
import SkillsShowcase from '../components/SkillsShowcase';
import ChatWidget from '../components/ChatWidget';

// Define the Home component as a React Functional Component
const Home: React.FC = () => {
  // Get the current theme (dark or light mode) from our context
  const { darkMode } = useTheme();

  // Animation variants for staggered content appearance
  // This creates a smooth, sequential animation effect
  const containerVariants = {
    hidden: { opacity: 0 },                    // Start invisible
    visible: {
      opacity: 1,                             // End fully visible
      transition: {
        staggerChildren: 0.2,                 // Delay between child animations (0.2 seconds)
      },
    },
  };

  // Animation variants for individual items
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },            // Start invisible and below normal position
    visible: {
      opacity: 1,                             // End fully visible
      y: 0,                                   // End at normal position
      transition: {
        duration: 0.6,                        // Animation duration
        ease: [0.6, -0.05, 0.01, 0.99] as const,  // Smooth easing function
      },
    },
  };

  // Feature highlights data for the home page
  // This showcases key skills and expertise areas
  const highlights = [
    {
      icon: Brain,                            // Brain icon for AI/ML
      title: 'AI & Machine Learning',
      description: 'Developing intelligent systems with TensorFlow, PyTorch, and advanced ML algorithms'
    },
    {
      icon: Code,                             // Code icon for development
      title: 'Full Stack Development',
      description: 'Building scalable web applications with React, Node.js, and modern cloud technologies'
    },
    {
      icon: Cpu,                              // CPU icon for electronics
      title: 'Electrical and Electronics Engineering',
      description: 'Bridging hardware and software with IoT, embedded systems, and circuit design expertise'
    },
    {
      icon: Zap,                              // Lightning icon for innovation
      title: 'Innovation & Problem Solving',
      description: 'Combining engineering principles with cutting-edge technology to solve complex challenges'
    }
  ];

  // Return JSX for the home page
  return (
    <div className="min-h-screen">

      {/* Hero Section - Main landing area */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">

        {/* Background Gradient - Dynamic based on theme */}
        <div className={`absolute inset-0 ${darkMode
            ? 'bg-gradient-to-br from-purple-900/20 via-gray-900 to-pink-900/20'  // Dark theme gradient
            : 'bg-gradient-to-br from-purple-50 via-white to-pink-50'             // Light theme gradient
          }`} />

        {/* Static Background Elements - Subtle visual interest without movement */}
        <div className="absolute inset-0 overflow-hidden">
          {/* First static element */}
          <div className={`absolute top-1/4 left-1/4 w-64 h-64 rounded-full ${darkMode ? 'bg-purple-500/5' : 'bg-purple-200/20'
              } blur-3xl`} />

          {/* Second static element */}
          <div className={`absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full ${darkMode ? 'bg-pink-500/5' : 'bg-pink-200/20'
              } blur-3xl`} />
        </div>

        {/* Main Content - Hero text and buttons */}
        <motion.div
          variants={containerVariants}      // Apply container animation variants
          initial="hidden"                  // Start in hidden state
          animate="visible"                 // Animate to visible state
          className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        >

          {/* Welcome Message */}
          <motion.div variants={itemVariants} className="mb-8">
            {/* Main heading with name */}
            <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 ${darkMode
                ? 'text-white'      // White text in dark mode
                : 'text-gray-900'   // Dark text in light mode
              }`}>
              Hello, I'm{' '}
              {/* Name with gradient text effect */}
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Ebru Kara
              </span>
            </h1>

            {/* Subtitle */}
            <p className={`text-xl sm:text-2xl lg:text-3xl font-light mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
              Full Stack Developer & Creative Problem Solver
            </p>
          </motion.div>

          {/* Mission Statement */}
          <motion.div variants={itemVariants} className="mb-12">
            {/* Card container with backdrop blur effect */}
            <div className={`p-8 rounded-2xl backdrop-blur-sm ${darkMode
                ? 'bg-white/5 border border-white/10'    // Semi-transparent white in dark mode
                : 'bg-white/80 border border-white/20'   // Semi-transparent white in light mode
              } shadow-xl`}>

              {/* Mission statement heading */}
              <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Electrical & Electronics Engineer | AI & Software Engineering
              </h2>

              {/* Mission statement text */}
              <p className={`text-lg leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                Before ChatGPT, I earned my degree in Electrical & Electronics Engineering. After the boom of AI, I began studying post-secondary AI & Software Engineering in Canada. <br/>I believe coding is an important skill that can come in handy for every career. I’m always learning and polishing my coding skills! Working, teaching, studying, and always curious.
                Open new opportunities and open to relocation.
              </p>
            </div>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {/* Primary CTA Button - Learn About Me */}
            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}  // Grow and lift on hover
                whileTap={{ scale: 0.95 }}           // Shrink when clicked
                className={`group px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${darkMode
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25'
                  } hover:shadow-xl hover:shadow-purple-500/40`}
              >
                Learn About Me
                {/* Arrow icon that moves on hover */}
                <ArrowRight className="inline ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>

            {/* Secondary CTA Button - View My Work */}
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-full font-semibold text-lg border-2 transition-all duration-300 ${darkMode
                    ? 'border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-gray-900'
                    : 'border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white'
                  } backdrop-blur-sm`}
              >
                View My Work
              </motion.button>
            </Link>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            {/* Animated chevron that bounces up and down */}
            <motion.div
              animate={{ y: [0, 10, 0] }}        // Bounce animation
              transition={{
                duration: 2,                     // 2 second cycle
                repeat: Infinity,                // Repeat forever
                ease: "easeInOut",              // Smooth easing
              }}
            >
              <ChevronDown className={`w-8 h-8 ${darkMode ? 'text-gray-400' : 'text-gray-600'
                }`} />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced Features Section */}
      <section className={`py-20 ${darkMode ? 'bg-gray-800/50' : 'bg-gray-50'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}     // Start invisible and below
            whileInView={{ opacity: 1, y: 0 }}   // Animate when scrolled into view
            transition={{ duration: 0.8 }}       // Animation duration
            viewport={{ once: true }}            // Only animate once
            className="text-center mb-16"
          >
            <h2 className={`text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'
              }`}>
              Unique Value Proposition
            </h2>
            <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
              Where Electrical and Electronics Engineer meets AI Innovation
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Map through highlights array to create feature cards */}
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}                    // Unique key for React
                initial={{ opacity: 0, y: 40 }}         // Start invisible and below
                whileInView={{ opacity: 1, y: 0 }}       // Animate when in view
                transition={{ duration: 0.8, delay: index * 0.2 }}  // Staggered animation
                viewport={{ once: true }}               // Only animate once
                whileHover={{ y: -5 }}                  // Lift on hover
                className={`p-8 rounded-2xl transition-all duration-300 ${darkMode
                    ? 'bg-gray-800 border border-gray-700 hover:border-purple-500/50'
                    : 'bg-white border border-gray-200 hover:border-purple-500/50'
                  } shadow-lg hover:shadow-xl`}
              >
                {/* Feature icon */}
                <div className={`inline-flex p-4 rounded-full mb-6 ${darkMode
                    ? 'bg-purple-500/20 text-purple-400'
                    : 'bg-purple-100 text-purple-600'
                  }`}>
                  <highlight.icon className="w-8 h-8" />
                </div>

                {/* Feature title */}
                <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  {highlight.title}
                </h3>

                {/* Feature description */}
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  {highlight.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Achievement Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className={`p-8 rounded-2xl ${darkMode
                ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20'
                : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200/50'
              }`}
          >
            {/* Achievement section header */}
            <div className="text-center mb-8">
              <Award className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'
                }`} />
              <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Ready for Today's Tech Challenges
              </h3>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                Currently advancing my expertise in AI & Software Engineering at Centennial College
              </p>
            </div>

            {/* Achievement statistics grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              {/* AI/ML Projects stat */}
              <div>
                <div className={`text-2xl font-bold mb-2 ${darkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}>
                  AI/ML Projects
                </div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  Computer Vision, NLP, Predictive Analytics
                </p>
              </div>

              {/* IoT Solutions stat */}
              <div>
                <div className={`text-2xl font-bold mb-2 ${darkMode ? 'text-pink-400' : 'text-pink-600'
                  }`}>
                  IoT Solutions
                </div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  Smart Systems, Sensor Networks, Edge Computing
                </p>
              </div>

              {/* Full Stack Apps stat */}
              <div>
                <div className={`text-2xl font-bold mb-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'
                  }`}>
                  Full Stack Apps
                </div>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  React, Node.js, Cloud Deployment
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Showcase Section - Import from separate component */}
      <SkillsShowcase />

      {/* Chat Widget - Import from separate component */}
      <ChatWidget />

      {/* Additional Features Section */}

    </div>
  );
};

// Export the Home component so it can be imported and used in other files
export default Home;