
import React from 'react';
import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle?: string;
  imageUrl: string;
  ctaText?: string;
  ctaPath?: string;
  height?: string;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, imageUrl, ctaText, ctaPath, height = "min-h-[80vh]" }) => {
  return (
    <section className={`relative flex items-center justify-center overflow-hidden ${height}`}>
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10000ms] ease-out hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight animate-fade-in-up">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl font-medium mb-10 max-w-2xl mx-auto opacity-90">
            {subtitle}
          </p>
        )}
        {ctaText && ctaPath && (
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link 
              to={ctaPath} 
              className="bg-hi-green hover:bg-hi-green/90 text-white px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-2xl"
            >
              {ctaText}
            </Link>
            <Link 
              to="/gallery" 
              className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white px-10 py-4 rounded-full font-bold transition-all shadow-xl"
            >
              EXPLORE GALLERY
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
