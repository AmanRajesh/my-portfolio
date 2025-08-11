import React from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experiences } from '../data/portfolio';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Professional Experience</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            My professional journey showcasing growth, achievements, and the impact 
            I've made at various organizations.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 to-teal-500 hidden md:block"></div>

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={index}
                className="relative group"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-teal-500 
                              rounded-full border-4 border-gray-900 group-hover:scale-125 
                              transition-transform duration-300 hidden md:block"></div>

                {/* Experience Card */}
                <div className="md:ml-16 bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm 
                              border border-gray-700/50 hover:border-gray-600/70 
                              transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl">
                  
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 
                                   transition-colors duration-300">
                        {experience.position}
                      </h3>
                      <div className="flex items-center text-teal-400 font-semibold mt-1">
                        <span>{experience.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm mt-2 sm:mt-0">
                      <Calendar size={16} className="mr-2" />
                      {experience.duration}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-4 leading-relaxed">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-400 flex items-center">
                      <ChevronRight size={16} className="mr-1" />
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="bg-gradient-to-r from-blue-500/20 to-teal-500/20 
                                   border border-blue-500/30 text-blue-300 px-3 py-1 
                                   rounded-md text-sm hover:from-blue-500/30 hover:to-teal-500/30 
                                   transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Career Highlights */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl p-8 
                        backdrop-blur-sm border border-gray-600/30">
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">Career Highlights</h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center group">
                <div className="text-3xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  100K+
                </div>
                <div className="text-gray-300 text-sm">Users Impacted</div>
              </div>
              
              <div className="text-center group">
                <div className="text-3xl font-bold text-teal-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  50+
                </div>
                <div className="text-gray-300 text-sm">Projects Completed</div>
              </div>
              
              <div className="text-center group">
                <div className="text-3xl font-bold text-orange-400 mb-2 group-hover:scale-110 transition-transform duration-300">
                  5+
                </div>
                <div className="text-gray-300 text-sm">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;