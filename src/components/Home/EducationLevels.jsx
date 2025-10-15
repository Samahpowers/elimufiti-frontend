import React from 'react';
import { Baby, GraduationCap, Users, Trophy } from 'lucide-react';

export default function EducationLevels({ onLevelSelect }) {
  const levels = [
    {
      id: 'preprimary',
      name: 'Pre-Primary',
      description: 'Early childhood development resources',
      icon: Baby,
      color: 'bg-pink-500',
      grades: 'Pre-Primary 1 & 2'
    },
    {
      id: 'primary',
      name: 'Primary School',
      description: 'Foundation learning materials',
      icon: GraduationCap,
      color: 'bg-blue-500',
      grades: 'Grade 1 - 6'
    },
    {
      id: 'junior',
      name: 'Junior Secondary',
      description: 'Intermediate level resources',
      icon: Users,
      color: 'bg-green-500',
      grades: 'Grade 7 - 9'
    },
    {
      id: 'senior',
      name: 'Senior Secondary',
      description: 'Advanced learning materials',
      icon: Trophy,
      color: 'bg-purple-500',
      grades: 'Grade 10 - 12'
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Choose Your Education Level
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Access tailored resources for every stage of the Kenyan education system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level) => {
            const IconComponent = level.icon;
            return (
              <div
                key={level.id}
                className="group bg-white border border-gray-200 rounded-xl p-6 shadow-md relative overflow-hidden"
              >
                {/* Icon with enhanced styling */}
                <div className={`${level.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg relative z-10`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                
                {/* Enhanced typography */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 relative z-10">
                  {level.name}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed relative z-10">
                  {level.description}
                </p>
                
                {/* Grade info with badge styling */}
                <div className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4 relative z-10">
                  {level.grades}
                </div>
                
                {/* Enhanced button */}
                <button
                  onClick={() => onLevelSelect(level.id)}
                  className="w-full mt-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg relative z-10 flex items-center justify-center space-x-2"
                >
                  <span>Browse Resources</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 bg-gradient-to-br from-green-100 to-yellow-100 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}