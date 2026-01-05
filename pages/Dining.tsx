
import React from 'react';
import Hero from '../components/Common/Hero';
import { Utensils, Clock, Martini, Coffee } from 'lucide-react';

const Dining: React.FC = () => {
  return (
    <div className="bg-neutral-50 animate-fade-in">
      <Hero 
        title="Toast to Toast"
        subtitle="A modern, casual dining experience designed for the discerning traveler."
        imageUrl="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <span className="text-hi-green font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Our Concept</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Modern Flavors, Timeless Comfort</h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                Toast to Toast is our signature on-site restaurant and bar, offering a fresh take on casual dining. Whether you're fueling up for a day at the Convention Center or unwinding after a concert at Credit One Amphitheatre, we provide the perfect setting.
              </p>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-xl shadow-md text-hi-green"><Coffee /></div>
                  <div>
                    <h4 className="font-bold">Artisanal Breakfast</h4>
                    <p className="text-sm text-neutral-500">Available from 6:30 AM to 10:00 AM daily.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-xl shadow-md text-hi-green"><Utensils /></div>
                  <div>
                    <h4 className="font-bold">Casual Dinner</h4>
                    <p className="text-sm text-neutral-500">Chef-curated menu available 5:00 PM to 10:00 PM.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-white p-3 rounded-xl shadow-md text-hi-green"><Martini /></div>
                  <div>
                    <h4 className="font-bold">Craft Bar & Lounge</h4>
                    <p className="text-sm text-neutral-500">Expertly mixed cocktails and local brews.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" alt="Restaurant interior" className="rounded-3xl shadow-2xl" />
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-hi-green rounded-full flex items-center justify-center text-white font-bold animate-pulse text-center p-4">
                WEEKDAY HAPPY HOUR
              </div>
            </div>
          </div>

          {/* Menus / CTA */}
          <div className="bg-white p-12 md:p-20 rounded-3xl shadow-xl text-center">
            <h3 className="text-3xl font-bold mb-8">Ready to Dine?</h3>
            <p className="text-neutral-500 max-w-2xl mx-auto mb-12">
              Explore our current seasonal menu featuring locally sourced ingredients and international inspirations.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <button className="bg-hi-green text-white px-12 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg">
                VIEW BREAKFAST MENU
              </button>
              <button className="bg-hi-green text-white px-12 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg">
                VIEW DINNER MENU
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dining;
