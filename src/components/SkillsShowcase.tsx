/**
 * File name: SkillsShowcase.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Skills Showcase Component - Interactive skills display with proficiency levels
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Brain, 
  Cpu, 
  Database, 
  Cloud, 
  Smartphone,
  Zap,
  Globe,
  Settings,
  TrendingUp
} from 'lucide-react';
import { useTheme } from '../App';

interface Skill {
  name: string;
  level: number;
  category: string;
  icon: React.ElementType;
  description: string;
  projects: string[];
}

const SkillsShowcase: React.FC = () => {
  const { darkMode } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const skills: Skill[] = [
    // AI & Machine Learning
    {
      name: 'Machine Learning',
      level: 90,
      category: 'AI & ML',
      icon: Brain,
      description: 'Advanced ML algorithms, model training, and deployment',
      projects: ['Predictive Analytics Dashboard', 'Image Recognition System', 'Recommendation Engine']
    },
    {
      name: 'Deep Learning',
      level: 85,
      category: 'AI & ML',
      icon: Brain,
      description: 'Neural networks, CNNs, RNNs using TensorFlow & PyTorch',
      projects: ['Computer Vision App', 'NLP Chatbot', 'Time Series Forecasting']
    },
    {
      name: 'Computer Vision',
      level: 80,
      category: 'AI & ML',
      icon: Brain,
      description: 'Image processing, object detection, facial recognition',
      projects: ['Smart Security System', 'Medical Image Analysis', 'Quality Control AI']
    },
    {
      name: 'Natural Language Processing',
      level: 75,
      category: 'AI & ML',
      icon: Brain,
      description: 'Text analysis, sentiment analysis, language models',
      projects: ['Document Classifier', 'Sentiment Analysis Tool', 'Language Translator']
    },

    // Frontend Development
    {
      name: 'React/Next.js',
      level: 95,
      category: 'Frontend',
      icon: Code2,
      description: 'Advanced React patterns, hooks, state management',
      projects: ['E-commerce Platform', 'Real-time Dashboard', 'Mobile-first Web Apps']
    },
    {
      name: 'TypeScript',
      level: 90,
      category: 'Frontend',
      icon: Code2,
      description: 'Type-safe development, advanced TypeScript patterns',
      projects: ['Enterprise Applications', 'API Integration', 'Component Libraries']
    },
    {
      name: 'Vue.js',
      level: 80,
      category: 'Frontend',
      icon: Code2,
      description: 'Vue 3, Composition API, Vuex state management',
      projects: ['Admin Dashboard', 'Progressive Web App', 'Real-time Chat']
    },

    // Backend Development
    {
      name: 'Node.js/Express',
      level: 90,
      category: 'Backend',
      icon: Database,
      description: 'RESTful APIs, microservices, real-time applications',
      projects: ['API Gateway', 'Microservices Architecture', 'Real-time Analytics']
    },
    {
      name: 'Python',
      level: 95,
      category: 'Backend',
      icon: Database,
      description: 'Django, Flask, data science libraries, automation',
      projects: ['ML Pipeline', 'Data Processing System', 'Web Scraping Tools']
    },
    {
      name: 'Database Design',
      level: 85,
      category: 'Backend',
      icon: Database,
      description: 'MongoDB, PostgreSQL, Redis, database optimization',
      projects: ['Scalable Database Architecture', 'Data Migration', 'Performance Optimization']
    },

    // Electronics & Engineering
    {
      name: 'Embedded Systems',
      level: 85,
      category: 'Electronics',
      icon: Cpu,
      description: 'Microcontrollers, Arduino, Raspberry Pi, IoT development',
      projects: ['Smart Home System', 'Industrial Monitoring', 'Sensor Networks']
    },
    {
      name: 'Circuit Design',
      level: 80,
      category: 'Electronics',
      icon: Cpu,
      description: 'PCB design, analog/digital circuits, signal processing',
      projects: ['Custom PCB Designs', 'Signal Processing Units', 'Power Management']
    },
    {
      name: 'IoT Development',
      level: 90,
      category: 'Electronics',
      icon: Cpu,
      description: 'Connected devices, sensor integration, edge computing',
      projects: ['Smart Agriculture System', 'Industrial IoT Platform', 'Environmental Monitoring']
    },

    // Cloud & DevOps
    {
      name: 'AWS/Azure',
      level: 80,
      category: 'Cloud',
      icon: Cloud,
      description: 'Cloud architecture, serverless, containerization',
      projects: ['Scalable Web Applications', 'ML Model Deployment', 'Microservices on Cloud']
    },
    {
      name: 'Docker/Kubernetes',
      level: 75,
      category: 'Cloud',
      icon: Cloud,
      description: 'Containerization, orchestration, CI/CD pipelines',
      projects: ['Container Orchestration', 'Automated Deployment', 'Scalable Infrastructure']
    },

    // Mobile Development
    {
      name: 'React Native',
      level: 85,
      category: 'Mobile',
      icon: Smartphone,
      description: 'Cross-platform mobile apps, native performance',
      projects: ['E-commerce Mobile App', 'Social Media Platform', 'IoT Control App']
    }
  ];

  const categories = ['All', 'AI & ML', 'Frontend', 'Backend', 'Electronics', 'Cloud', 'Mobile'];

  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    const colors = {
      'AI & ML': 'from-purple-500 to-indigo-600',
      'Frontend': 'from-blue-500 to-cyan-500',
      'Backend': 'from-green-500 to-emerald-600',
      'Electronics': 'from-orange-500 to-red-500',
      'Cloud': 'from-teal-500 to-blue-600',
      'Mobile': 'from-pink-500 to-rose-600'
    };
    return colors[category as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Technical Expertise
          </h2>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Combining Electronics Engineering background with AI and Software Development skills
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : darkMode
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`group p-6 rounded-2xl transition-all duration-300 ${
                darkMode 
                  ? 'bg-gray-800 border border-gray-700 hover:border-purple-500/50' 
                  : 'bg-white border border-gray-200 hover:border-purple-500/50'
              } shadow-lg hover:shadow-xl`}
            >
              {/* Skill Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${getCategoryColor(skill.category)}`}>
                    <skill.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {skill.name}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      darkMode 
                        ? 'bg-purple-900/30 text-purple-400' 
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      {skill.category}
                    </span>
                  </div>
                </div>
                <div className={`text-lg font-bold ${
                  skill.level >= 90 ? 'text-green-500' :
                  skill.level >= 80 ? 'text-blue-500' :
                  skill.level >= 70 ? 'text-yellow-500' : 'text-orange-500'
                }`}>
                  {skill.level}%
                </div>
              </div>

              {/* Progress Bar */}
              <div className={`w-full h-2 rounded-full mb-4 ${
                darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`h-full rounded-full bg-gradient-to-r ${getCategoryColor(skill.category)}`}
                />
              </div>

              {/* Description */}
              <p className={`text-sm mb-4 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {skill.description}
              </p>

              {/* Projects */}
              <div>
                <h4 className={`text-sm font-semibold mb-2 ${
                  darkMode ? 'text-gray-200' : 'text-gray-800'
                }`}>
                  Recent Projects:
                </h4>
                <div className="space-y-1">
                  {skill.projects.slice(0, 2).map((project, projectIndex) => (
                    <div key={projectIndex} className="flex items-center text-xs">
                      <div className={`w-1 h-1 rounded-full mr-2 ${
                        darkMode ? 'bg-purple-400' : 'bg-purple-600'
                      }`} />
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        {project}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className={`mt-16 p-8 rounded-2xl ${
            darkMode 
              ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20' 
              : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200/50'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className={`text-3xl font-bold mb-2 ${
                darkMode ? 'text-purple-400' : 'text-purple-600'
              }`}>
                15+
              </div>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Technologies Mastered
              </p>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${
                darkMode ? 'text-pink-400' : 'text-pink-600'
              }`}>
                50+
              </div>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Projects Completed
              </p>
            </div>
            <div>
              <div className={`text-3xl font-bold mb-2 ${
                darkMode ? 'text-blue-400' : 'text-blue-600'
              }`}>
                3+
              </div>
              <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Years Experience
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SkillsShowcase;