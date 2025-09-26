/**
 * File name: Projects.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Projects Page Component - Showcase of portfolio projects with detailed descriptions
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Calendar, Tag, Eye, Code } from 'lucide-react';
import { useTheme } from '../App';

const Projects: React.FC = () => {
  const { darkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Project categories for filtering
  const categories = ['All', 'AI & ML', 'IoT Development', 'Mobile App', 'Full Stack'];

  // Project data - In a real application, this would come from a database or API
  const projects = [
    {
      id: 1,
      title: 'AI-Powered E-Commerce Platform',
      category: 'Full Stack',
      description: 'An intelligent e-commerce solution with ML-based product recommendations, computer vision for image search, and predictive analytics for inventory management. Built with React, Node.js, TensorFlow.js, and MongoDB.',
      image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React', 'Node.js', 'TensorFlow.js', 'MongoDB', 'Computer Vision', 'ML Algorithms'],
      role: 'AI Engineer & Full Stack Developer',
      outcome: 'Increased sales by 45% through AI recommendations and reduced search time by 60%',
      date: '2024',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Smart IoT Monitoring System',
      category: 'IoT Development',
      description: 'An intelligent IoT system for industrial monitoring using custom sensors, edge computing, and real-time analytics. Features predictive maintenance alerts, energy optimization, and remote control capabilities.',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Arduino', 'Raspberry Pi', 'Python', 'MQTT', 'InfluxDB', 'Machine Learning'],
      role: 'IoT Engineer & Data Scientist',
      outcome: 'Reduced equipment downtime by 35% and energy consumption by 25%',
      date: '2024',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'AI-Enhanced Mobile App',
      category: 'Mobile App',
      description: 'A React Native mobile application with integrated AI features including voice recognition, image classification, and personalized recommendations. Includes offline ML capabilities and real-time data synchronization.',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['React Native', 'TensorFlow Lite', 'Firebase ML', 'Voice Recognition', 'Computer Vision'],
      role: 'Mobile AI Developer',
      outcome: 'Achieved 92% accuracy in image classification and 40% increase in user engagement',
      date: '2023',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 4,
      title: 'Machine Learning Analytics Dashboard',
      category: 'AI & ML',
      description: 'A comprehensive ML analytics platform with real-time model monitoring, automated retraining pipelines, and interactive visualizations. Features A/B testing for ML models and performance optimization tools.',
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Python', 'TensorFlow', 'React', 'D3.js', 'MLflow', 'Docker'],
      role: 'ML Engineer & Data Scientist',
      outcome: 'Improved model performance by 30% and reduced deployment time by 50%',
      date: '2023',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      id: 5,
      title: 'Embedded Systems Control Platform',
      category: 'Full Stack',
      description: 'A comprehensive platform for controlling and monitoring embedded systems remotely. Features real-time sensor data collection, automated control algorithms, and predictive maintenance using machine learning.',
      image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['C/C++', 'Python', 'React', 'WebSockets', 'Time Series Analysis', 'Edge Computing'],
      role: 'Embedded Systems Engineer',
      outcome: 'Achieved 99.5% system uptime and 40% reduction in maintenance costs',
      date: '2023',
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 6,
      title: 'Computer Vision Quality Control System',
      category: 'AI & ML',
      description: 'An automated quality control system using computer vision and deep learning for manufacturing. Features real-time defect detection, classification, and reporting with 99.2% accuracy rate.',
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      technologies: ['Python', 'OpenCV', 'TensorFlow', 'YOLO', 'Industrial Cameras', 'Edge Deployment'],
      role: 'Computer Vision Engineer',
      outcome: 'Reduced defect detection time by 85% and improved accuracy to 99.2%',
      date: '2024',
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    }
  ];

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className={`text-5xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            My Projects
          </h1>
          <p className={`text-xl ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            A showcase of my recent work and creative solutions
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? darkMode
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                    : 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                  : darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence>
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-800 border border-gray-700' 
                    : 'bg-white border border-gray-200'
                } shadow-lg hover:shadow-2xl`}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </span>
                  </div>
                )}

                {/* Project Image */}
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                  
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-4">
                      <motion.a
                        href={project.liveUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                        aria-label="View live project"
                      >
                        <Eye className="w-5 h-5" />
                      </motion.a>
                      <motion.a
                        href={project.githubUrl}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                        aria-label="View source code"
                      >
                        <Code className="w-5 h-5" />
                      </motion.a>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  {/* Title and Category */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-xl font-bold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {project.title}
                    </h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
                      darkMode 
                        ? 'bg-purple-900/30 text-purple-400' 
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      <Tag className="w-3 h-3 mr-1" />
                      {project.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className={`text-sm mb-4 line-clamp-3 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Role and Outcome */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <span className={`font-medium ${
                        darkMode ? 'text-purple-400' : 'text-purple-600'
                      }`}>
                        Role:
                      </span>
                      <span className={`ml-2 ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {project.role}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className={`font-medium ${
                        darkMode ? 'text-green-400' : 'text-green-600'
                      }`}>
                        Outcome:
                      </span>
                      <span className={`ml-2 ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {project.outcome}
                      </span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`px-2 py-1 rounded-md text-xs font-medium ${
                            darkMode 
                              ? 'bg-gray-700 text-gray-300' 
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Date and Links */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center text-sm">
                      <Calendar className={`w-4 h-4 mr-1 ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`} />
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                        {project.date}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <a
                        href={project.liveUrl}
                        className={`p-2 rounded-lg transition-colors ${
                          darkMode 
                            ? 'text-gray-400 hover:text-purple-400 hover:bg-gray-700' 
                            : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
                        }`}
                        aria-label="View live project"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        href={project.githubUrl}
                        className={`p-2 rounded-lg transition-colors ${
                          darkMode 
                            ? 'text-gray-400 hover:text-purple-400 hover:bg-gray-700' 
                            : 'text-gray-600 hover:text-purple-600 hover:bg-gray-100'
                        }`}
                        aria-label="View source code"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className={`text-xl ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Projects;