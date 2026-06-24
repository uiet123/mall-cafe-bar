import React from 'react';
import { cafeData } from '../data';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section-padding bg-primary">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          <div className="about-image-col w-full md:w-1/2">
            <div className="image-wrapper relative">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2071&auto=format&fit=crop" 
                alt="Cafe Interior" 
                className="rounded-lg shadow-lg w-full"
              />
              <div className="experience-badge absolute glass-panel">
                <span className="font-serif text-3xl font-bold text-accent block">10+</span>
                <span className="text-sm font-medium text-light">Years of Service</span>
              </div>
            </div>
          </div>
          
          <div className="about-text-col w-full md:w-1/2 text-center md:text-left">
            <h2 className="heading-lg mb-6 font-serif">A Tradition of <span className="text-gradient italic">Taste</span></h2>
            <p className="text-lg mb-8">
              At The Mall Cafe Bar, we pride ourselves on offering more than just food. We provide a hearty, comforting experience right in the heart of Livingston. From our generous portion sizes to our perfectly brewed coffee, every detail is designed to make you feel right at home.
            </p>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4 mb-8">
              {cafeData.amenities.slice(0, 4).map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-accent" />
                  <span className="text-base font-medium">{amenity}</span>
                </div>
              ))}
            </div>
            
            <a href="#menu" className="btn btn-primary">View Our Menu</a>
          </div>

        </div>
      </div>

      <style>{`
        .bg-primary { background-color: var(--bg-primary); }
        .text-3xl { font-size: 2.25rem; line-height: 1; margin-bottom: 0.25rem; }
        .font-medium { font-weight: 500; }
        .rounded-lg { border-radius: var(--radius-lg); }
        .text-accent { color: var(--accent-primary); }
        .text-light { color: var(--text-light); }
        
        .md\\:flex-row { flex-direction: column; }
        .w-full { width: 100%; }
        
        @media (min-width: 768px) {
          .md\\:flex-row { flex-direction: row; }
          .md\\:w-1\\/2 { width: 50%; }
          .md\\:text-left { text-align: left; }
          .md\\:justify-start { justify-content: flex-start; }
        }

        .image-wrapper img {
          width: 100%;
          height: auto;
          object-fit: cover;
        }

        .experience-badge {
          bottom: -2rem;
          right: -2rem;
          padding: 1.5rem 2rem;
          text-align: center;
        }
        
        .gap-x-8 { column-gap: 2rem; }
        .gap-y-4 { row-gap: 1rem; }

        @media (max-width: 768px) {
          .experience-badge {
            bottom: -1rem;
            right: 1rem;
            padding: 1rem 1.5rem;
          }
          .text-3xl { font-size: 1.75rem; }
          .about-image-col { margin-bottom: 2rem; }
        }
      `}</style>
    </section>
  );
}
