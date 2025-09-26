/**
 * File name: About.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * About Page Component - Personal information, bio, skills, and resume download
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Download, MapPin, Calendar, GraduationCap, Code2, Database, Palette, Globe } from 'lucide-react';
import { useTheme } from '../App';

const About: React.FC = () => {
  const { darkMode } = useTheme();

  // Skills categorized for better organization
  const skillCategories = [
    {
      category: 'AI & Machine Learning',
      icon: Code2,
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Computer Vision', 'NLP', 'Deep Learning'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      category: 'Full Stack Development',
      icon: Code2,
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Vue.js', 'HTML5/CSS3'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      category: 'Backend & Cloud',
      icon: Database,
      skills: ['Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      category: 'Electronics & IoT',
      icon: Database,
      skills: ['Arduino', 'Raspberry Pi', 'Circuit Design', 'Embedded C', 'Sensor Integration', 'PCB Design'],
      color: 'from-orange-500 to-red-500'
    }
  ];

  // Personal information
  const personalInfo = [
    { icon: MapPin, label: 'Location', value: 'Toronto, Ontario, Canada' },
    { icon: Calendar, label: 'Experience', value: '3+ Years in Development & Engineering' },
    { icon: GraduationCap, label: 'Current Studies', value: 'AI & Software Engineering' },
    { icon: GraduationCap, label: 'Background', value: 'Electronics & Electrical Engineering Degree' },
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
          <h1 className={`text-5xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'
            }`}>
            About Me
          </h1>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
            Get to know the person behind the code
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Personal Information & Photo Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-1"
          >
            {/* Profile Photo */}
            <div className="text-center mb-8">
              <div className={`w-64 h-64 mx-auto rounded-full p-2 ${darkMode
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                  : 'bg-gradient-to-br from-purple-500 to-pink-500'
                }`}>
                <div className={`w-full h-full rounded-full overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-gray-200'
                  } flex items-center justify-center`}>
                  {/* Profile photo */}
                  <img
                    src="https://media.licdn.com/dms/image/v2/D5603AQGjEZA3wZFP9w/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1715354169613?e=1761782400&v=beta&t=GHd96Mjsbg_B-xgxIKie5IHt8IesAs3ZcYqC7XN8V_w"
                    alt="Ebru Kara - Profile Picture"
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      // Fallback to initials if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  {/* Fallback placeholder */}
                  <div
                    className={`w-full h-full rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-300'
                      } flex items-center justify-center`}
                    style={{ display: 'none' }}
                  >
                    <span className={`text-6xl font-bold ${darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>EK</span>
                  </div>
                </div>
              </div>
              <h2 className={`text-3xl font-bold mt-6 mb-2 ${darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Ebru Kara
              </h2>
              <p className={`text-lg ${darkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>
                Full Stack Developer
              </p>
            </div>

            {/* Personal Information */}
            <div className={`p-6 rounded-2xl ${darkMode
                ? 'bg-gray-800 border border-gray-700'
                : 'bg-white border border-gray-200'
              } shadow-lg mb-8`}>
              <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Personal Information
              </h3>
              <div className="space-y-4">
                {personalInfo.map((info, index) => (
                  <div key={info.label} className="flex items-center space-x-3">
                    <info.icon className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'
                      }`} />
                    <div>
                      <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        {info.label}
                      </p>
                      <p className={`${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resume Download Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-center"
            >
              <button
                onClick={() => {
                  // Open Google Drive resume in new tab
                  window.open('https://drive.google.com/file/d/1hRA1exXp41qroLVr__PsZDjKMiB4aGmq/view?usp=sharing', '_blank');
                }}
                className={`inline-flex items-center px-8 py-4 rounded-full font-semibold text-white shadow-lg transition-all duration-300 ${darkMode
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-purple-500/40'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-purple-500/40'
                  } hover:shadow-xl`}
              >
                <Download className="w-5 h-5 mr-2" />
                View Resume (PDF)
              </button>
            </motion.div>
          </motion.div>

          {/* Biography and Skills Section */}
          <div className="lg:col-span-2 space-y-12">

            {/* Biography Section */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className={`p-8 rounded-2xl ${darkMode
                  ? 'bg-gray-800 border border-gray-700'
                  : 'bg-white border border-gray-200'
                } shadow-lg`}>
                <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  Who I Am
                </h3>
                <div className={`text-lg leading-relaxed space-y-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                  <p>
                    Hello! I'm <strong>Ebru Kara</strong>, I’m an Employment Consultant and Engineer with a background in Artificial Intelligence, Software Development, and Electrical & Electronics Engineering. Beyond the titles, I’m driven by one thing: creating meaningful solutions to real-world problems.





                  </p>
                  <p>
                    On one side, I help people navigate their careers, discover opportunities, and grow into roles that match their strengths. I also partner with employers to support employers in accessing hiring incentives, streamline training, and bring in digital tools that make hiring and onboarding more effective. I’ve delivered workshops on AI, LLMs, AI Agents, and practical tech tools for both job seekers and professionals.
                  </p>
                  <p>
                    On the other side, I design and develop tech solutions that are practical, human-centered, and impactful. My engineering foundation, combined with modern AI and software innovation, allows me to build tools that truly make a difference.
                  </p>
                  <p>
                    I am a perfectionist who works only to make a difference. Whether I am developing systems, coding web apps, or guiding careers as an Employment Consultant, my focus is always on creating solutions that truly matter.

                    Let's discuss how my unique background can contribute to your team's success!
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Skills Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className={`text-2xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                Technical Skills
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    whileHover={{ y: -5 }}
                    className={`p-6 rounded-2xl transition-all duration-300 ${darkMode
                        ? 'bg-gray-800 border border-gray-700 hover:border-purple-500/50'
                        : 'bg-white border border-gray-200 hover:border-purple-500/50'
                      } shadow-lg hover:shadow-xl`}
                  >
                    <div className="flex items-center mb-4">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                        <category.icon className="w-5 h-5 text-white" />
                      </div>
                      <h4 className={`text-lg font-semibold ml-3 ${darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                        {category.category}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className={`px-3 py-1 rounded-full text-sm font-medium ${darkMode
                              ? 'bg-gray-700 text-gray-300'
                              : 'bg-gray-100 text-gray-700'
                            }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;