import React, { useState, useEffect } from 'react';
import { personalInfo, skills } from '../mock';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      observer.observe(aboutSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - About Text */}
          <div className={`transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black mb-8">
              About
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                {personalInfo.bio}
              </p>
              
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                Especializo-me em traduzir conceitos complexos em narrativas visuais 
                claras e envolventes, trabalhando desde o desenvolvimento inicial da 
                ideia até a execução final do projeto.
              </p>

              <p className="text-lg text-gray-700 font-light leading-relaxed">
                Minha abordagem combina sensibilidade artística com rigor técnico, 
                sempre buscando soluções criativas que elevem a mensagem da marca 
                e criem conexões genuínas com o público.
              </p>
            </div>

            {/* Experience Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-light text-black mb-2">8+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Anos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-black mb-2">50+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Projetos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-black mb-2">15+</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">Prêmios</div>
              </div>
            </div>
          </div>

          {/* Right Column - Skills & Image */}
          <div className={`transition-all duration-1000 ease-out delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            {/* Profile Image */}
            <div className="mb-12">
              <div className="aspect-[3/4] bg-gray-200 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=face"
                  alt="Jonathan do Nascimento"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <h3 className="text-xl font-medium text-black mb-6">
                Skills & Expertise
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="text-sm text-gray-600 py-2 px-3 bg-white hover:bg-gray-100 transition-colors border border-gray-200"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Education/Experience */}
            <div className="mt-12">
              <h3 className="text-xl font-medium text-black mb-6">
                Background
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-black">Universidade de São Paulo</h4>
                    <span className="text-sm text-gray-500">2015</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Bacharelado em Audiovisual
                  </p>
                </div>
                
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-black">ESPM</h4>
                    <span className="text-sm text-gray-500">2017</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Pós-graduação em Direção de Arte
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;