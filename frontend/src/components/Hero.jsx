import React, { useEffect, useState } from 'react';
import { personalInfo } from '../mock';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 lg:px-8 pt-16">
      <div className="max-w-6xl mx-auto text-center">
        <div className={`transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Main name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-black mb-6">
            {personalInfo.name.split(' ').map((word, index) => (
              <span key={index} className="block">
                {word}
              </span>
            ))}
          </h1>

          {/* Role */}
          <div className="mb-12">
            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 font-light tracking-wide">
              {personalInfo.role}
            </p>
          </div>

          {/* Location */}
          <div className="mb-16">
            <p className="text-sm md:text-base text-gray-400 uppercase tracking-widest font-medium">
              {personalInfo.location}
            </p>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex flex-col items-center">
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-4 font-medium">
                Scroll para explorar
              </p>
              <div className="w-px h-16 bg-gray-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;