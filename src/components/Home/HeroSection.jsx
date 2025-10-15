import React from 'react';
import { BookOpen, Users, Award, Download } from 'lucide-react';

export default function HeroSection({ onNavigate }) {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="text-white">CBC Resources for</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
              Every Kenyan School
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Comprehensive, curriculum-aligned teaching and learning materials 
            for all education levels in Kenya's Competency-Based Curriculum.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button 
              onClick={() => onNavigate('resources')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors shadow-lg"
            >
              Explore Resources
            </button>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('showSubscription'))}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors"
            >
              View Plans
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-500 bg-opacity-30 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <BookOpen className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">2,100+</div>
              <div className="text-blue-200 text-sm">Resources</div>
            </div>
            
            <div className="text-center">
              <div className="bg-green-500 bg-opacity-30 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Users className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">5,000+</div>
              <div className="text-blue-200 text-sm">Educators</div>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-500 bg-opacity-30 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Award className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">98%</div>
              <div className="text-blue-200 text-sm">CBC Aligned</div>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-500 bg-opacity-30 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                <Download className="h-8 w-8" />
              </div>
              <div className="text-2xl font-bold">35K+</div>
              <div className="text-blue-200 text-sm">Downloads</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}