import React from 'react';
import { Star, Quote } from 'lucide-react';
import { reviews } from '../data';

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-primary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="heading-lg mb-4 font-serif">Loved by our <span className="text-accent italic">Guests</span></h2>
          <p className="text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here is what our lovely community has to say about their experience.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <div key={index} className="glass-card review-card animate-fade-up" style={{ animationDelay: `${index * 150}ms` }}>
              <Quote className="quote-icon mb-6" size={36} />
              <div className="stars flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < review.rating ? "var(--accent-primary)" : "none"} 
                    color={i < review.rating ? "var(--accent-primary)" : "var(--border-color)"} 
                  />
                ))}
              </div>
              <p className="text-base mb-8 font-serif italic text-secondary leading-relaxed">"{review.text}"</p>
              <div className="author-info">
                <h4 className="font-sans font-semibold text-lg text-light">{review.author}</h4>
                <p className="text-sm">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .bg-primary {
          background-color: var(--bg-primary);
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
        }

        .review-card {
          padding: 3rem 2.5rem;
          display: flex;
          flex-direction: column;
          height: 100%;
          border-top: 4px solid transparent;
          transition: all var(--transition-normal);
        }
        
        .review-card:hover {
          border-top-color: var(--accent-primary);
        }

        .quote-icon {
          color: rgba(197, 160, 89, 0.2);
        }

        .author-info {
          margin-top: auto;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }
        
        .leading-relaxed {
          line-height: 1.8;
        }

        @media (max-width: 768px) {
          .review-card {
            padding: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
