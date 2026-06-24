import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Reviews from './components/Reviews';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}

export default App;
