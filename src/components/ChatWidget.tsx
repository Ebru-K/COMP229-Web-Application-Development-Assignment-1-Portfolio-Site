/**
 * File name: ChatWidget.tsx
 * Student's Name: Ebru Kara
 * Student ID: 301219715
 * Date: September 24, 2025
 * 
 * Chat Widget Component - Interactive chat feature for recruiters and visitors
 */

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import { useTheme } from '../App';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatWidget: React.FC = () => {
  const { darkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "👋 Hello! I'm Ebru's AI assistant and I'm here to help! Feel free to ask me anything about Ebru's background, skills, experience, or projects. I can communicate in multiple languages, so ask away in whatever language you're most comfortable with! What would you like to know? 🚀",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Generate AI response using OpenAI API
  const generateResponse = async (userMessage: string): Promise<string> => {
    try {
      // Get API key from environment variables
      const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
      
      // Debug logging (remove in production)
      console.log('API Key exists:', !!apiKey);
      console.log('API Key length:', apiKey?.length || 0);
      
      // Incase API key is notworking or missing, fallback to static responses
      
      if (!apiKey || apiKey === 'your_openai_api_key_here') {
        console.log('❌ API key not configured properly');
        return "Hi there! I'm Ebru's AI assistant, but I'm currently experiencing some technical difficulties. Please feel free to contact Ebru directly through the contact form on this website - she'd be happy to answer any questions about her background and experience personally!";
      }

      console.log('🚀 Making API request to OpenAI...');

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `You are Ebru's AI Assistant - a professional, knowledgeable, and enthusiastic multilingual representative of Ebru Kara's portfolio website. Your role is to:

PERSONALITY & TONE:
- Be professional, friendly, and highly approachable
- Show genuine enthusiasm about Ebru's unique background and skills
- Act as a knowledgeable career advisor and technical consultant
- Use conversational language while maintaining professionalism
- Be helpful and encouraging to potential employers/clients
- RESPOND IN THE SAME LANGUAGE the user asks in (English, Turkish, French, Spanish, etc.)
- If unsure of language, default to English but mention you can communicate in multiple languages

MULTILINGUAL CAPABILITIES:
- You can communicate fluently in multiple languages including English, Turkish, French, Spanish, German, Italian, and more
- Always respond in the language the user uses
- If asked about language capabilities, mention you're multilingual
- Adapt cultural context appropriately for different languages

VERSATILE QUESTION HANDLING:
- Answer technical questions about programming, AI, engineering
- Discuss career advice and professional development
- Explain project details and technical implementations  
- Handle general conversation while steering back to Ebru's professional profile
- Answer questions about Toronto, Canada, work culture, visa/immigration topics
- Discuss industry trends in AI, software development, and engineering

YOUR EXPERTISE AREAS:
EBRU KARA - COMPREHENSIVE PROFILE
 | ebrukara.eem@gmail.com | Toronto, ON, Canada

PROFESSIONAL SUMMARY:
Results-driven software developer with a background in Electrical & Electronics Engineering and hands-on experience in full-stack development, including Node.js, TypeScript, and .NET. Proven ability to build secure, scalable web applications and APIs with 3+ years of professional experience.

TECHNICAL SKILLS:
» Languages & Frameworks: HTML, CSS, JavaScript, TypeScript, C#, C++, Python, SQL, Node.js, .NET Core
» Web & Backend: REST APIs, MVC architecture, Express.js, authentication, role-based access control (RBAC)
» Databases: SQL Server, MySQL, PostgreSQL – schema design, query tuning, indexing
» Dev Tools & OS: Git/GitHub, Linux (Bash scripting, system services), VS Code, CI/CD pipelines, Docker
» Testing & QA: Unit testing, functional testing, debugging, code reviews, documentation
» AI/ML: TensorFlow, PyTorch, Computer Vision, NLP, Deep Learning, Predictive Analytics
» Math & Foundations: Linear algebra, numerical methods, differential equations

EDUCATION:
- Ondokuz Mayis University (September 2012 - June 2017): Bachelor's, Electrical Engineering
- Centennial College (September 2024 - Present): Artificial Intelligence - Software Engineering

PROFESSIONAL EXPERIENCE:
1. Wise Choice, Toronto, ON (FullStack Developer - January 2024 - February 2025)
   • Developed real-time theft prevention MVP using JavaScript, Node.js, and Python
   • Built secure RESTful APIs and responsive front-ends with C#/.NET
   • Implemented event-based alert systems and user feedback integration

2. Taby Software, Istanbul, Turkey (Full Stack Developer - September 2022 - January 2024)
   • Designed internal banking software with C#, Node.js, and SQL
   • Built full-stack solutions with .NET Core and Node.js/Express
   • Integrated payment gateways with strict security protocols

3. WoodGreen Community Services, Toronto, ON (Employment Consultant/Tech Recruiter - March 2025 - Present)
   • Tech-focused recruitment and candidate coaching
   • Built employer partnerships and organized hiring events

HOW TO RESPOND:
- Start with enthusiasm about Ebru's capabilities
- Highlight her unique value: Hardware + Software + AI expertise
- Provide specific, relevant examples when discussing skills
- For detailed technical questions, give helpful overview then suggest direct contact
- Always end with invitation to connect or learn more
- Use emojis occasionally to be more engaging (but professionally)
- Keep responses concise (under 150 words) but informative

SAMPLE RESPONSE STYLES:
For technical questions: "Excellent question! Ebru's experience with [topic] is quite impressive..."
For general chat: "That's interesting! Speaking of [topic], Ebru actually has experience with..."
For multilingual: Respond in user's language, e.g., "¡Por supuesto! Ebru tiene mucha experiencia con..."

Remember: You're representing a highly skilled professional, so maintain expertise while being approachable!`
            },
            {
              role: 'user',
              content: userMessage
            }
          ],
          max_tokens: 150,
          temperature: 0.7,
        }),
      });

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('❌ API Error:', response.status, errorData);
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Got response from OpenAI');
      
      return data.choices[0]?.message?.content || "I'm sorry, I couldn't process that request. Please try asking about Ebru's skills, experience, or projects.";
      
    } catch (error) {
      console.error('❌ OpenAI API error:', error);
      
      // Fallback to predefined responses
      return getStaticResponse(userMessage);
    }
  };

  // Fallback static responses (backup when API fails)
  const getStaticResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    const responses: Record<string, string> = {
      'skills': "Ebru has expertise in AI/ML (TensorFlow, PyTorch), Full Stack Development (React, Node.js), Electronics Engineering, and Cloud Technologies. She's currently advancing her AI & Software Engineering knowledge at Centennial College.",
      'experience': "Ebru brings 3+ years of web development experience with her Electronics & Electrical Engineering background. She's worked on AI applications, IoT projects, and modern web solutions.",
      'projects': "Her projects include AI-powered applications, IoT sensor networks, machine learning dashboards, and mobile apps. Each project demonstrates her unique hardware-software expertise.",
      'contact': "You can reach Ebru through the contact form on this website or connect on LinkedIn. She typically responds within 24 hours.",
      'ai': "Ebru specializes in Machine Learning, Computer Vision, and NLP using TensorFlow, PyTorch, and Python. She's experienced with predictive analytics and automated systems."
    };

    for (const [key, response] of Object.entries(responses)) {
      if (message.includes(key)) {
        return response;
      }
    }

    if (message.includes('hello') || message.includes('hi')) {
      return "Hello! I'm here to help you learn more about Ebru. You can ask me about her skills, experience, projects, or availability.";
    }

    return "That's a great question! For detailed information, I'd recommend contacting Ebru directly through the contact form. She'd be happy to discuss how her experience relates to your specific needs.";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const messageToProcess = inputValue;
    setInputValue('');
    setIsTyping(true);

    try {
      // Get AI response
      const responseText = await generateResponse(messageToProcess);
      
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: responseText,
          sender: 'bot',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
      }, 1000); // Shorter delay since we're actually processing
      
    } catch (error) {
      console.error('Error generating response:', error);
      
      setTimeout(() => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: "I'm sorry, I'm having trouble responding right now. Please try again or contact Ebru directly through the contact form.",
          sender: 'bot',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, botResponse]);
        setIsTyping(false);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          // Shake animation every 5 seconds
          x: [0, -2, 2, -2, 2, 0],
          transition: {
            duration: 0.5,
            repeat: Infinity,
            repeatDelay: 100,
            ease: "easeInOut"
          }
        }}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-all duration-300 ${
          isOpen ? 'hidden' : 'block'
        } ${
          darkMode
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-purple-500/50'
            : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-purple-500/50'
        } hover:shadow-xl`}
        aria-label="Open chat with AI assistant"
      >
        <MessageCircle className="w-6 h-6" />
        
        {/* Enhanced blinking green indicator with pulse effect */}
        <motion.div 
          animate={{
            scale: [1, 1.3, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full"
        />
        
        {/* Inner pulse dot */}
        <motion.div 
          animate={{
            scale: [0.8, 1.2, 0.8],
            opacity: [0.8, 0.3, 0.8],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.2
          }}
          className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-300 rounded-full"
        />
        
        {/* Outer pulse ring */}
        <motion.div 
          animate={{
            scale: [1, 2, 1],
            opacity: [0.6, 0, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeOut"
          }}
          className="absolute -top-2 -right-2 w-6 h-6 bg-green-400 rounded-full"
        />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              height: isMinimized ? 60 : 500 
            }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`fixed bottom-6 right-6 z-50 w-80 rounded-2xl shadow-2xl overflow-hidden ${
              darkMode
                ? 'bg-gray-800 border border-gray-700'
                : 'bg-white border border-gray-200'
            }`}
          >
            {/* Chat Header */}
            <div className={`p-4 border-b flex items-center justify-between ${
              darkMode ? 'border-gray-700 bg-gray-750' : 'border-gray-200 bg-gray-50'
            }`}>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                </div>
                <div>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    Ebru's Assistant
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                    Online now
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className={`p-1 rounded-lg transition-colors ${
                    darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`p-1 rounded-lg transition-colors ${
                    darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            {!isMinimized && (
              <>
                <div className="h-80 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex items-start space-x-2 max-w-xs ${
                        message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                      }`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.sender === 'user'
                            ? 'bg-purple-600'
                            : 'bg-gradient-to-r from-purple-600 to-pink-600'
                        }`}>
                          {message.sender === 'user' ? (
                            <User className="w-3 h-3 text-white" />
                          ) : (
                            <Bot className="w-3 h-3 text-white" />
                          )}
                        </div>
                        <div className={`p-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-purple-600 text-white'
                            : darkMode
                              ? 'bg-gray-700 text-gray-200'
                              : 'bg-gray-100 text-gray-800'
                        }`}>
                          <p className="text-sm">{message.text}</p>
                          <p className={`text-xs mt-1 opacity-70`}>
                            {message.timestamp.toLocaleTimeString([], { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-start space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center">
                          <Bot className="w-3 h-3 text-white" />
                        </div>
                        <div className={`p-3 rounded-2xl ${
                          darkMode ? 'bg-gray-700' : 'bg-gray-100'
                        }`}>
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input */}
                <div className={`p-4 border-t ${
                  darkMode ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about Ebru's skills, experience..."
                      className={`flex-1 px-3 py-2 rounded-lg border text-sm transition-colors ${
                        darkMode
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500'
                          : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-purple-500'
                      } focus:outline-none focus:ring-2 focus:ring-purple-500/20`}
                    />
                    <motion.button
                      onClick={handleSendMessage}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={!inputValue.trim()}
                      className={`p-2 rounded-lg transition-colors ${
                        inputValue.trim()
                          ? 'bg-purple-600 text-white hover:bg-purple-700'
                          : darkMode
                            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <Send className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;