import React from 'react';
import { cafeData } from '../data';

export default function Highlights() {
  return (
    <section id="menu" className="section-padding bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4 font-serif text-primary">Signature <span className="text-accent italic">Highlights</span></h2>
          <p className="text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of hearty meals and refreshing salads, crafted with the freshest ingredients.
          </p>
        </div>

        <div className="highlights-grid">
          {cafeData.highlights.map((item, index) => (
            <div key={index} className="glass-card highlight-item animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="item-content">
                <h3 className="font-serif font-bold text-xl mb-2 text-gradient">{item.name}</h3>
                <p className="text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bg-secondary {
          background-color: var(--bg-secondary);
        }
        
        .text-primary { color: var(--text-primary); }

        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        .highlight-item {
          display: flex;
          flex-direction: column;
          height: 100%;
          overflow: hidden;
          position: relative;
        }
        
        .highlight-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: var(--accent-primary);
          opacity: 0;
          transition: opacity var(--transition-normal);
        }
        
        .highlight-item:hover::before {
          opacity: 1;
        }

        .item-content {
          padding: 2.5rem 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 100%;
        }

        .text-xl {
          font-size: 1.25rem;
          line-height: 1.3;
        }

        @media (max-width: 768px) {
          .item-content {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
