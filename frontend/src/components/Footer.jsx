import React from 'react';
import { personalInfo } from '../mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white py-16 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left - Name & Role */}
          <div>
            <button 
              onClick={scrollToTop}
              className="text-2xl font-light tracking-tight hover:opacity-70 transition-opacity mb-2"
            >
              {personalInfo.name}
            </button>
            <p className="text-gray-400 text-sm">
              {personalInfo.role}
            </p>
            <p className="text-gray-500 text-sm mt-2">
              {personalInfo.location}
            </p>
          </div>

          {/* Center - Quick Links */}
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">
              Navegação
            </h4>
            <nav className="space-y-2">
              {['Work', 'About', 'Awards', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const element = document.getElementById(item.toLowerCase());
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-400 hover:text-white transition-colors text-sm"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {/* Right - Contact */}
          <div>
            <h4 className="font-medium mb-4 text-sm uppercase tracking-widest">
              Contato
            </h4>
            <div className="space-y-2">
              <a
                href={`mailto:${personalInfo.email}`}
                className="block text-gray-400 hover:text-white transition-colors text-sm"
              >
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="block text-gray-400 hover:text-white transition-colors text-sm"
              >
                {personalInfo.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} {personalInfo.name}. Todos os direitos reservados.
          </p>
          
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors text-sm"
            >
              Instagram
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors text-sm"
            >
              LinkedIn
            </a>
            <a
              href={personalInfo.social.vimeo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors text-sm"
            >
              Vimeo
            </a>
            <a
              href={personalInfo.social.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-white transition-colors text-sm"
            >
              Behance
            </a>
          </div>
        </div>

        {/* Back to top */}
        <div className="text-center mt-8">
          <button
            onClick={scrollToTop}
            className="text-gray-500 hover:text-white transition-colors text-xs uppercase tracking-widest"
          >
            Voltar ao topo
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;