import React from 'react';
import { Star, MapPin, Coffee, Utensils } from 'lucide-react';
import { cafeData } from '../data';

export default function Hero() {
  return (
    <section className="hero relative">
      <div className="hero-bg">
        <div className="overlay"></div>
      </div>
      
      <div className="container hero-content flex-col items-center justify-center text-center">
        <div className="info-badge animate-fade-up flex items-center gap-2">
          <Star className="text-accent" size={18} fill="currentColor" />
          <span className="font-sans font-semibold">{cafeData.rating}</span>
          <span className="text-sm">({cafeData.reviewsCount} Reviews)</span>
        </div>
        
        <h1 className="heading-xl mt-6 mb-4 animate-fade-up delay-100 font-serif">
          {cafeData.name}
        </h1>
        
        <p className="text-lg max-w-2xl mt-4 mb-12 animate-fade-up delay-200" style={{ color: 'rgba(250, 248, 245, 0.8)' }}>
          {cafeData.serviceOptions.join(' • ')}
        </p>
        
        <div className="flex flex-wrap justify-center gap-6 animate-fade-up delay-300 w-full max-w-4xl">
          <div className="hero-card glass-card">
            <div className="icon-wrapper">
              <MapPin size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-lg mb-1">Location</h3>
              <p className="text-sm">{cafeData.locationInfo}</p>
            </div>
          </div>
          
          <div className="hero-card glass-card">
            <div className="icon-wrapper">
              <Utensils size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-lg mb-1">Hearty Food</h3>
              <p className="text-sm">Breakfast, Lunch & Quick Bites</p>
            </div>
          </div>
          
          <div className="hero-card glass-card">
            <div className="icon-wrapper">
              <Coffee size={24} className="text-accent" />
            </div>
            <div>
              <h3 className="font-serif font-semibold text-lg mb-1">Great Coffee</h3>
              <p className="text-sm">Perfectly brewed beverages</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 5rem;
          color: var(--text-light);
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          z-index: -1;
        }

        .hero-bg .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(59, 42, 37, 0.85) 0%, rgba(59, 42, 37, 0.95) 100%);
        }

        .hero-content {
          position: relative;
          z-index: 1;
        }

        .info-badge {
          padding: 0.5rem 1.25rem;
          border-radius: var(--radius-full);
          background: rgba(250, 248, 245, 0.1);
          border: 1px solid rgba(250, 248, 245, 0.2);
          backdrop-filter: blur(8px);
          display: inline-flex;
        }

        .hero-card {
          flex: 1;
          min-width: 250px;
          padding: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          text-align: left;
          gap: 1.25rem;
          border-radius: var(--radius-lg);
          transition: all var(--transition-normal);
        }
        
        .hero-card:hover {
          background: rgba(250, 248, 245, 0.08);
          transform: translateY(-3px);
        }

        .hero-card .text-sm {
          color: rgba(250, 248, 245, 0.7);
        }

        .icon-wrapper {
          background: rgba(197, 160, 89, 0.15);
          padding: 12px;
          border-radius: 50%;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        @media (max-width: 768px) {
          .hero-card {
            min-width: 100%;
            padding: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
}
