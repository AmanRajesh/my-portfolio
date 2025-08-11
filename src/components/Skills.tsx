import React from 'react';

const Skills: React.FC = () => {
  const skillsData = [
    {
      category: "Languages",
      color: "from-orange-500 to-orange-600",
      skills: ["Java", "C++", "C", "Python", "HTML", "CSS"]
    },
    {
      category: "Frameworks & Libraries",
      color: "from-blue-500 to-blue-600",
      skills: ["Spring Boot", "React"]
    },
    {
      category: "Databases",
      color: "from-teal-500 to-teal-600",
      skills: ["PostgreSQL", "MongoDB"]
    },
    {
      category: "Tools & Platforms",
      color: "from-purple-500 to-purple-600",
      skills: ["Docker", "GitHub", "ThingSpeak", "Ganache", "Keil", "Flash Magic", "Firebase"]
    },
    {
      category: "Technologies",
      color: "from-pink-500 to-pink-600",
      skills: ["Blockchain", "Embedded Systems"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Here’s an overview of the technologies and tools I work with across different domains.
          </p>
        </div>

        {/* Skills List */}
        <div className="grid lg:grid-cols-2 gap-8">
          {skillsData.map((category, index) => (
            <div
              key={index}
              className="bg-gray-700/30 p-6 rounded-xl backdrop-blur-sm border border-gray-600/30"
            >
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <div
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color} mr-3`}
                ></div>
                {category.category}
              </h3>
              <ul className="text-gray-300 space-y-2">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="flex items-center">
                    <span className="mr-2">•</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
