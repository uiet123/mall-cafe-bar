import React from 'react';
import { Coffee, MapPin, Phone, MessageCircle, Globe } from 'lucide-react';
import { cafeData } from '../data';

export default function Footer() {
  return (
    <footer id="contact" className="dark-section relative" style={{ paddingTop: '5rem' }}>
      <div className="container footer-container">
        <div className="footer-col">
          <a href="#" className="logo flex items-center gap-2 mb-6">
            <Coffee size={36} className="text-accent" />
            <span className="font-serif font-bold text-2xl tracking-tight text-light">The Mall Cafe Bar</span>
          </a>
          <p className="text-secondary mb-8 max-w-sm leading-relaxed">
            The perfect spot in Livingston for a hearty breakfast, a delightful lunch, or just a great cup of coffee. Experience classic elegance with every visit.
          </p>
          <div className="social-links flex gap-4">
            <a href="#" aria-label="Website"><Globe size={20} /></a>
            <a href="#" aria-label="Message"><MessageCircle size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="font-serif text-xl font-semibold mb-6">Visit Us</h4>
          <ul className="footer-contact flex-col gap-5">
            <li className="flex items-start gap-3">
              <MapPin className="text-accent shrink-0 mt-1" size={20} />
              <div className="text-secondary">
                <span className="block">{cafeData.address}</span>
                <span className="block mt-1 text-sm italic">{cafeData.locationInfo}</span>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-accent shrink-0" size={20} />
              <span className="text-secondary">{cafeData.phone}</span>
            </li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h4 className="font-serif text-xl font-semibold mb-6">Hours</h4>
          <ul className="footer-contact flex-col gap-3">
            <li className="flex justify-between text-secondary">
              <span>Mon - Wed</span>
              <span>9:00 am - 5:30 pm</span>
            </li>
            <li className="flex justify-between text-secondary">
              <span>Thu - Sat</span>
              <span>9:30 am - 6:00 pm</span>
            </li>
            <li className="flex justify-between text-secondary">
              <span>Sunday</span>
              <span>10:00 am - 5:00 pm</span>
            </li>
            <li className="mt-4 pt-4 border-t border-light text-accent italic">
              {cafeData.status}
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom text-center">
        <p className="text-sm text-secondary">© {new Date().getFullYear()} {cafeData.name}. All rights reserved.</p>
      </div>

      <style>{`
        .footer-container {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 4rem;
          padding-bottom: 5rem;
        }

        .text-2xl { font-size: 1.75rem; }
        .text-light { color: var(--text-light) !important; }
        .block { display: block; }
        .border-t { border-top: 1px solid var(--border-light); }
        .border-light { border-color: var(--border-light); }

        .social-links a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(250, 248, 245, 0.05);
          color: var(--text-light);
          transition: all var(--transition-normal);
          border: 1px solid rgba(250, 248, 245, 0.1);
        }

        .social-links a:hover {
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          color: var(--bg-tertiary);
          transform: translateY(-3px);
        }

        .footer-bottom {
          padding: 2rem 0;
          border-top: 1px solid var(--border-light);
        }

        @media (max-width: 768px) {
          .footer-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </footer>
  );
}
