import React, { useState, useEffect } from 'react';
import { awards } from '../mock';

const Awards = () => {
  const [visibleAwards, setVisibleAwards] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const awardId = parseInt(entry.target.dataset.awardId);
            setVisibleAwards(prev => [...new Set([...prev, awardId])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const awardElements = document.querySelectorAll('.award-item');
    awardElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black mb-4">
            Awards & Recognition
          </h2>
          <p className="text-lg text-gray-600 font-light max-w-2xl">
            Reconhecimentos internacionais e nacionais pelos trabalhos desenvolvidos 
            em direção de arte e análise audiovisual.
          </p>
        </div>

        {/* Awards List */}
        <div className="space-y-8">
          {awards.map((award, index) => (
            <div
              key={award.id}
              data-award-id={award.id}
              className={`award-item group transition-all duration-700 ease-out ${
                visibleAwards.includes(award.id) 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 py-8 border-b border-gray-100 hover:border-gray-300 transition-colors">
                {/* Award Name */}
                <div className="md:col-span-1">
                  <h3 className="text-xl font-medium text-black group-hover:text-gray-600 transition-colors">
                    {award.name}
                  </h3>
                </div>

                {/* Year */}
                <div className="md:col-span-1">
                  <p className="text-lg text-gray-500 font-light">
                    {award.year}
                  </p>
                </div>

                {/* Category */}
                <div className="md:col-span-1">
                  <p className="text-base text-gray-600 font-medium">
                    {award.category}
                  </p>
                </div>

                {/* Project */}
                <div className="md:col-span-1">
                  <p className="text-base text-gray-600 font-light italic">
                    {award.project}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recognition Quote */}
        <div className="mt-20 text-center">
          <blockquote className="text-2xl md:text-3xl font-light text-gray-700 italic max-w-4xl mx-auto leading-relaxed">
            "A direção de arte não é apenas sobre estética, é sobre criar 
            narrativas visuais que conectam emocionalmente com o público e 
            elevam a mensagem da marca."
          </blockquote>
          <cite className="block mt-6 text-sm text-gray-500 uppercase tracking-widest">
            Jonathan do Nascimento
          </cite>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200">
          <div className="text-center">
            <div className="text-3xl font-light text-black mb-2">5</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Cannes Lions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-light text-black mb-2">8</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Clio Awards</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-light text-black mb-2">12</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Effie Brasil</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-light text-black mb-2">15</div>
            <div className="text-sm text-gray-500 uppercase tracking-widest">Wave Festival</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;