
import React, { useState } from 'react';
import Hero from '../components/Common/Hero';

const CATEGORIES = ['All', 'Exterior', 'Lobby', 'Guest Rooms', 'Pool', 'Dining', 'Event Spaces'];

const IMAGES = [
  { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb', category: 'Exterior' },
  { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945', category: 'Pool' },
  { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304', category: 'Guest Rooms' },
  { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427', category: 'Guest Rooms' },
  { url: 'https://images.unsplash.com/photo-1517840901100-8179e982ad93', category: 'Lobby' },
  { url: 'https://images.unsplash.com/photo-1550966841-391ad55a0b84', category: 'Dining' },
  { url: 'https://images.unsplash.com/photo-1517457373958-b7bdd458ad20', category: 'Event Spaces' },
  { url: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061', category: 'Guest Rooms' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de', category: 'Dining' },
  { url: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407', category: 'Event Spaces' },
  { url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7', category: 'Pool' },
  { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', category: 'Exterior' },
];

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages = activeCategory === 'All' 
    ? IMAGES 
    : IMAGES.filter(img => img.category === activeCategory);

  return (
    <div className="bg-white animate-fade-in">
      <Hero 
        title="Gallery"
        subtitle="A visual journey through our hotel's modern elegance."
        imageUrl="https://images.unsplash.com/photo-1551882547-ff43c63fedfe?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all border-2 ${
                  activeCategory === cat 
                    ? 'bg-hi-green border-hi-green text-white shadow-lg' 
                    : 'bg-transparent border-neutral-100 text-neutral-500 hover:border-hi-green hover:text-hi-green'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((img, i) => (
              <div 
                key={i} 
                className="group relative h-80 overflow-hidden rounded-2xl shadow-lg cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <img 
                  src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
                  alt={img.category}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-hi-green/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                  <span className="text-xs uppercase tracking-widest font-bold mb-2">Category</span>
                  <h4 className="text-xl font-bold">{img.category}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
