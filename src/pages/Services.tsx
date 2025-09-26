/**
 * File name: Services.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Services Page Component - Showcase of offered services with detailed descriptions
 */

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Smartphone, 
  Palette, 
  Globe, 
  Database, 
  Zap,
  CheckCircle,
  ArrowRight,
  Monitor,
  Layers,
  Search,
  BarChart,
  Brain,
  Cpu
} from 'lucide-react';
import { useTheme } from '../App';

const Services: React.FC = () => {
  const { darkMode } = useTheme();

  // Main services offered
  const services = [
    {
      id: 1,
      icon: Brain,
      title: 'AI & Machine Learning Solutions',
      shortDescription: 'Intelligent systems powered by advanced AI and machine learning algorithms.',
      fullDescription: 'I develop custom AI solutions including computer vision systems, natural language processing applications, predictive analytics, and automated decision-making systems. From proof-of-concept to production deployment, I create AI that drives real business value.',
      features: [
        'Custom ML Model Development',
        'Computer Vision Applications',
        'Natural Language Processing',
        'Predictive Analytics',
        'AI Model Deployment & Optimization'
      ],
      technologies: ['TensorFlow', 'PyTorch', 'Python', 'OpenCV', 'scikit-learn', 'AWS SageMaker'],
      color: 'from-purple-500 to-indigo-500',
      price: 'Starting at $5,000'
    },
    {
      id: 2,
      icon: Cpu,
      title: 'IoT & Embedded Systems',
      shortDescription: 'Smart connected devices and embedded system solutions that integrate hardware, software, and sensors to enable real-time communication, data processing.',
      fullDescription: 'I design and develop IoT systems that bridge the physical and digital worlds. From sensor networks to edge computing solutions, I create intelligent systems that collect, process, and act on real-world data.',
      features: [
        'Custom Sensor Integration',
        'Edge Computing Solutions',
        'Real-time Data Processing',
        'Remote Monitoring Systems',
        'Predictive Maintenance'
      ],
      technologies: ['Arduino', 'Assembly','Raspberry Pi', 'C/C++', 'Python', 'MQTT', 'InfluxDB'],
      color: 'from-orange-500 to-red-500',
      price: 'Starting at $4,000'
    },
    {
      id: 3,
      icon: Code,
      title: 'Full Stack Web Development',
      shortDescription: 'Modern web applications with AI integration and cloud deployment.',
      fullDescription: 'I create intelligent web applications that combine modern frontend frameworks with powerful backend systems and AI capabilities. From e-commerce platforms to data analytics dashboards, I build solutions that scale.',
      features: [
        'AI-Enhanced User Experiences',
        'Scalable Architecture Design',
        'Real-time Data Processing',
        'Advanced Analytics Integration',
        'Cloud Deployment'
      ],
      technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'AWS', 'TensorFlow.js'],
      color: 'from-blue-500 to-cyan-500',
      price: 'Starting at $3,500'
    },
    {
      id: 4,
      icon: Smartphone,
      title: 'AI-Powered Mobile Apps',
      shortDescription: 'Intelligent mobile applications with on-device AI capabilities, helping businesses boost productivity, improve customer engagement, and deliver smarter, more personalized experiences.',
      fullDescription: 'I develop mobile applications that leverage AI for enhanced user experiences. From image recognition to voice processing, I create apps that are both intelligent and performant.',
      features: [
        'On-device Machine Learning',
        'Computer Vision Integration',
        'Voice Recognition & NLP',
        'Offline AI Capabilities',
        'Cross-platform Development'
      ],
      technologies: ['React Native', 'TensorFlow Lite', 'Core ML', 'Firebase ML', 'Flutter'],
      color: 'from-green-500 to-emerald-500',
      price: 'Starting at $4,500'
    },
    {
      id: 5,
      icon: Database,
      title: 'Data Analytics & Visualization',
      shortDescription: 'Transform your data into actionable insights with advanced analytics.',
      fullDescription: 'I create comprehensive data analytics solutions that help you understand your business better. From data collection and processing to interactive visualizations and predictive models.',
      features: [
        'Custom Analytics Dashboards',
        'Predictive Modeling',
        'Real-time Data Processing',
        'Interactive Visualizations',
        'Automated Reporting'
      ],
      technologies: ['Python', 'R', 'Tableau', 'D3.js', 'Apache Spark', 'PostgreSQL'],
      color: 'from-teal-500 to-blue-500',
      price: 'Starting at $3,000'
    },
    {
      id: 6,
      icon: Globe,
      title: 'AI Consulting & Strategy',
      shortDescription: 'Strategic guidance for AI adoption and digital transformation.',
      fullDescription: 'I help organizations understand and implement AI solutions that align with their business goals. From feasibility studies to implementation roadmaps, I guide your AI transformation journey.',
      features: [
        'AI Readiness Assessment',
        'Technology Stack Recommendations',
        'Implementation Roadmaps',
        'Team Training & Workshops',
        'Proof of Concept Development'
      ],
      technologies: ['Strategic Planning', 'Technical Architecture', 'Team Training', 'POC Development'],
      color: 'from-yellow-500 to-orange-500',
      price: 'Starting at $2,000'
    }
  ];

  // Additional service categories
  const additionalServices = [
    {
      icon: Zap,
      title: 'AI Model Optimization',
      description: 'Optimize existing ML models for better performance and efficiency'
    },
    {
      icon: Layers,
      title: 'Hardware-Software Integration',
      description: 'Bridge embedded systems with cloud-based software solutions'
    },
    {
      icon: Monitor,
      title: 'System Monitoring & Maintenance',
      description: 'Continuous monitoring and maintenance of AI and IoT systems'
    },
    {
      icon: BarChart,
      title: 'Performance Analytics',
      description: 'Advanced analytics for system performance and business insights'
    }
  ];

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
            My Services
          </h1>
          <p className={`text-xl max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            I offer comprehensive digital solutions to help bring your ideas to life. 
            From concept to deployment, I'm here to support your journey in the digital world.
          </p>
        </motion.div>

        {/* Main Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                darkMode 
                  ? 'bg-gray-800 border border-gray-700' 
                  : 'bg-white border border-gray-200'
              } shadow-lg hover:shadow-2xl`}
            >
              {/* Background Gradient */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`} />
              
              <div className="p-8">
                {/* Service Header */}
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${service.color} mr-4`}>
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-2xl font-bold ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {service.title}
                    </h3>
                    <p className={`text-sm font-semibold ${
                      darkMode ? 'text-purple-400' : 'text-purple-600'
                    }`}>
                      {service.price}
                    </p>
                  </div>
                </div>

                {/* Short Description */}
                <p className={`text-lg mb-4 ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {service.shortDescription}
                </p>

                {/* Full Description */}
                <p className={`mb-6 ${
                  darkMode ? 'text-gray-400' : 'text-gray-700'
                }`}>
                  {service.fullDescription}
                </p>

                {/* Features List */}
                <div className="mb-6">
                  <h4 className={`text-lg font-semibold mb-3 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    What's Included:
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className={`w-4 h-4 mr-2 ${
                          darkMode ? 'text-green-400' : 'text-green-500'
                        }`} />
                        <span className={darkMode ? 'text-gray-300' : 'text-gray-700'}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className={`text-lg font-semibold mb-3 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          darkMode 
                            ? 'bg-gray-700 text-gray-300' 
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`group/btn flex items-center justify-center  w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    darkMode
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
                      : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
                  }`}
                ><a href="/contact">
                  Get Started</a>
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className={`text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Additional Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ y: -5 }}
                className={`p-6 rounded-xl text-center transition-all duration-300 ${
                  darkMode 
                    ? 'bg-gray-800 border border-gray-700 hover:border-purple-500/50' 
                    : 'bg-white border border-gray-200 hover:border-purple-500/50'
                } shadow-lg hover:shadow-xl`}
              >
                <div className={`inline-flex p-3 rounded-lg mb-4 ${
                  darkMode 
                    ? 'bg-purple-500/20 text-purple-400' 
                    : 'bg-purple-100 text-purple-600'
                }`}>
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {service.title}
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className={`text-center p-12 rounded-2xl ${
            darkMode 
              ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/20' 
              : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200/50'
          }`}
        >
          <h2 className={`text-3xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Ready to Start Your Project?
          </h2>
          <p className={`text-lg mb-8 max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Let's discuss your ideas and create something amazing together. 
            I'm here to help you bring your vision to life.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-8 py-4 rounded-full font-semibold text-lg text-white shadow-lg transition-all duration-300 ${
              darkMode
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-purple-500/40'
                : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-purple-500/40'
            } hover:shadow-xl`}
          >
            <a href="/contact">Get In Touch</a>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;