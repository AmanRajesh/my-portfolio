import React from 'react';
import { Code, Coffee, Lightbulb, Target } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Clean Code",
      description: "I write maintainable, well-documented code that scales"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Problem Solver",
      description: "I enjoy tackling complex challenges with creative solutions"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Results Driven",
      description: "Focused on delivering high-quality products on time"
    },
    {
      icon: <Coffee className="w-8 h-8" />,
      title: "Team Player",
      description: "Collaborative mindset with excellent communication skills"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Full-Stack Developer | Spring Boot | React | PostgreSQL | Blockchain | Embedded Systems
3rd Year CSE Student at RV College of Engineering (CGPA: 9.5) with a strong passion for building impactful tech solutions. Skilled in designing and developing innovative web applications and exploring emerging technologies to solve real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">My Journey</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                As a 3rd-year CSE student at RV College of Engineering (9.5 CGPA), I’ve built projects ranging from deep learning–based plant disease detection to IoT-powered smart water systems. My work spans Spring Boot, React, PostgreSQL, blockchain, and embedded systems — always focused on turning ideas into impactful, real-world solutions.
              </p>
              <p>
                
                
              </p>
              <p>
                
                
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-white mb-4">What I Bring to the Table</h4>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                   • Languages : Java | C++ | C | Python | HTML | CSS 
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-400 rounded-full mr-3"></span>
                  • Frameworks & Libraries : Spring Boot | React
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                  • Databases : PostgreSQL | MongoDB 
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                  • Tools & Platforms : Docker | GitHub | ThingSpeak | Ganache | Keil | Flash Magic | Firebase 
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                  • Technologies : Blockchain | Embedded Systems 
                </li>
              </ul>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-gray-700/50 p-6 rounded-lg backdrop-blur-sm border border-gray-600/30 
                         hover:bg-gray-700/70 transition-all duration-300 transform hover:scale-105 
                         hover:shadow-lg group"
              >
                <div className="text-blue-400 mb-4 group-hover:text-teal-400 transition-colors duration-300">
                  {highlight.icon}
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{highlight.title}</h4>
                <p className="text-gray-300 text-sm">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;