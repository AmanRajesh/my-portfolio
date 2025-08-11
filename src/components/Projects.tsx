import React, { useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import { Project } from '../types';
import marsBoticsImage from '../assets/mars-botics.png';


// Since you have only one project, define it here:
const project: Project = {
  id: 'mars-botics',
  title: 'Mars-Botics',
  image: marsBoticsImage,
  description: 'An AI-powered email assistant with seamless backend and frontend integration.',
  longDescription: `Developed backend using Spring Boot and PostgreSQL for email and user data management.
Created frontend with React for email interaction and user controls.
Built Gmail Assistant to automate reading and replying to business emails.
Utilized VectorDB to store and retrieve business information documents for efficient semantic search.
Integrated Gmail API for email access, sending, and management.
Used LangChain and LangGraph with LLMs (Gemini/LLaMA) to handle email context and processing.
Implemented VectorDB for storing and retrieving conversation context.
Deployed frontend on Vercel, backend on Render, and PostgreSQL database on Railway.`,
  technologies: [
    'Spring Boot',
    'PostgreSQL',
    'React',
    'Gmail API',
    'VectorDB',
    'LangChain',
    'LangGraph',
    'Gemini',
    'LLaMA',
    'Vercel',
    'Render',
    'Railway'
  ],
  
  githubUrl: 'https://github.com/yourusername/mars-botics', // update your repo url
  demoUrl: 'https://mars-botics-demo.vercel.app' // update your live demo url
};

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Project</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here is my recent project that showcases my skills and experience 
            in full-stack development, AI, and modern web technologies.
          </p>
        </div>

        {/* Single Project Card */}
        <div
          className="max-w-md mx-auto group bg-gray-800/50 rounded-xl overflow-hidden backdrop-blur-sm 
                     border border-gray-700/50 hover:border-gray-600/70 transition-all duration-300 
                     transform hover:scale-105 hover:shadow-2xl"
          style={{ animationDelay: '0s' }}
        >
          {/* Project Image */}
          <div className="relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute top-4 right-4">
              <span className="bg-gradient-to-r from-blue-500 to-teal-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                Featured
              </span>
            </div>
          </div>

          {/* Project Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">
              {project.title}
            </h3>
            <p className="text-gray-300 text-sm mb-4 line-clamp-2">
              {project.description}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="bg-gray-700/50 text-gray-300 text-xs px-2 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="text-gray-400 text-xs px-2 py-1">
                  +{project.technologies.length - 3} more
                </span>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedProject(project)}
                className="flex-1 bg-gradient-to-r from-blue-500 to-teal-500 text-white text-sm px-4 py-2 rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
              >
                View Details
              </button>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-gray-600 text-gray-400 rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300"
                >
                  <Github size={16} />
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-gray-600 text-gray-400 rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="relative">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent rounded-t-xl"></div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-gray-900/50 text-white p-2 rounded-full hover:bg-gray-900/70 transition-all duration-300"
                >
                  <X size={20} />
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-3xl font-bold text-white mb-2">{selectedProject.title}</h3>
                  <p className="text-gray-300">{selectedProject.description}</p>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">About This Project</h4>
                  <p className="text-gray-300 leading-relaxed whitespace-pre-line">{selectedProject.longDescription}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-gradient-to-r from-blue-500/20 to-teal-500/20 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-md text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  {selectedProject.demoUrl && (
                    <a
                      href="https://mars-jet.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                    >
                      <ExternalLink size={20} />
                      View Live Demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href="https://github.com/AmanRajesh/mars-botics"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border border-gray-600 text-gray-300 px-6 py-3 rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300"
                    >
                      <Github size={20} />
                      View Source
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
