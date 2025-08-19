import React, { useState, useEffect } from 'react';
import { Instagram, Linkedin, Play, Eye, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../mock';

const Contact = () => {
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

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      observer.observe(contactSection);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    {
      name: 'Instagram',
      url: personalInfo.social.instagram,
      icon: Instagram,
      description: '@jonathannascimento'
    },
    {
      name: 'LinkedIn',
      url: personalInfo.social.linkedin,
      icon: Linkedin,
      description: 'Perfil Profissional'
    },
    {
      name: 'Vimeo',
      url: personalInfo.social.vimeo,
      icon: Play,
      description: 'Portfolio Audiovisual'
    },
    {
      name: 'Behance',
      url: personalInfo.social.behance,
      icon: Eye,
      description: 'Trabalhos Criativos'
    }
  ];

  return (
    <section className="py-20 px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Contact Info */}
          <div className={`transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black mb-8">
              Contact
            </h2>
            
            <div className="space-y-8">
              <p className="text-lg text-gray-700 font-light leading-relaxed">
                Vamos conversar sobre seu próximo projeto? Estou sempre 
                interessado em colaborações criativas e novos desafios.
              </p>

              {/* Direct Contact */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail size={20} className="text-gray-500" />
                  <a 
                    href={`mailto:${personalInfo.email}`}
                    className="text-lg text-black hover:text-gray-600 transition-colors font-medium"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Phone size={20} className="text-gray-500" />
                  <a 
                    href={`tel:${personalInfo.phone}`}
                    className="text-lg text-black hover:text-gray-600 transition-colors font-medium"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-8">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center px-8 py-4 bg-black text-white hover:bg-gray-800 transition-colors text-base font-medium tracking-wide uppercase"
                >
                  Enviar Email
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Social Links */}
          <div className={`transition-all duration-1000 ease-out delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <h3 className="text-2xl font-light text-black mb-8">
              Onde me encontrar
            </h3>

            <div className="space-y-6">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block p-6 bg-white hover:bg-gray-100 transition-colors border border-gray-200 hover:border-gray-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <social.icon 
                      size={24} 
                      className="text-gray-500 group-hover:text-black transition-colors" 
                    />
                    <div>
                      <h4 className="font-medium text-black group-hover:text-gray-600 transition-colors">
                        {social.name}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">
                        {social.description}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h4 className="font-medium text-black mb-4">
                Tipos de Projeto
              </h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Campanhas Publicitárias</li>
                <li>• Filmes Institucionais</li>
                <li>• Conteúdo Digital</li>
                <li>• Séries e Documentários</li>
                <li>• Motion Graphics</li>
                <li>• Consultoria Audiovisual</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;