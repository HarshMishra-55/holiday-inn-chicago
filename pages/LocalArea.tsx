
import React from 'react';
import Hero from '../components/Common/Hero';
import { MapPin, Train, Music, Building2 } from 'lucide-react';

const ATTRACTIONS = [
  {
    name: 'Tinley Park Convention Center',
    distance: 'Across the Street',
    description: 'Premier venue for trade shows, corporate meetings, and major regional events.',
    icon: <Building2 />,
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Credit One Amphitheatre',
    distance: '1.2 Miles',
    description: 'One of the Midwest’s largest outdoor music venues hosting world-class artists.',
    icon: <Music />,
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Metra Train Station',
    distance: '0.8 Miles',
    description: 'Direct and easy rail access to the heart of downtown Chicago.',
    icon: <Train />,
    image: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800'
  },
  {
    name: 'Downtown Chicago',
    distance: '25 Miles',
    description: 'World-class museums, shopping on the Magnificent Mile, and iconic architecture.',
    icon: <MapPin />,
    image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&q=80&w=800'
  }
];

const LocalArea: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <Hero 
        title="Local Area"
        subtitle="Explore the vibrant heart of Tinley Park and the Greater Chicago area."
        imageUrl="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
           <div className="max-w-3xl mb-20">
             <span className="text-hi-green font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Destination</span>
             <h2 className="text-4xl font-bold mb-6">At the Center of Everything</h2>
             <p className="text-neutral-600 text-lg">
               Our hotel is strategically located to give you the best of both worlds: the quiet convenience of Tinley Park and easy access to the excitement of downtown Chicago.
             </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             {ATTRACTIONS.map((attr, i) => (
               <div key={i} className="group relative overflow-hidden rounded-3xl h-96 flex flex-col justify-end p-8 text-white">
                 <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${attr.image})` }}></div>
                 <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                 <div className="relative z-10">
                   <div className="flex items-center space-x-3 text-hi-green mb-3">
                     {attr.icon}
                     <span className="text-xs font-bold uppercase tracking-widest text-white/80">{attr.distance}</span>
                   </div>
                   <h3 className="text-2xl font-bold mb-3">{attr.name}</h3>
                   <p className="text-sm opacity-80 leading-relaxed max-w-md">{attr.description}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Map Integration Placeholder */}
      <section className="py-24 bg-neutral-900 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="bg-neutral-800 rounded-3xl overflow-hidden h-[600px] flex flex-col md:flex-row shadow-2xl">
             <div className="w-full md:w-1/3 p-12 flex flex-col justify-center text-white">
                <h3 className="text-3xl font-bold mb-6">Get Directions</h3>
                <p className="text-neutral-400 mb-8 leading-relaxed">
                  We are conveniently located near I-80 and Harlem Avenue, making us easily accessible from all directions.
                </p>
                <div className="space-y-6">
                  <div>
                    <h5 className="font-bold text-hi-green mb-1 uppercase text-xs">Address</h5>
                    <p className="text-sm">18320 North Creek Drive<br />Tinley Park, IL 60477</p>
                  </div>
                  <div>
                    <h5 className="font-bold text-hi-green mb-1 uppercase text-xs">Transit Tip</h5>
                    <p className="text-sm">Use the Rock Island District Metra line for a 45-minute ride to LaSalle Street Station in Chicago.</p>
                  </div>
                </div>
                <button className="mt-12 bg-hi-green text-white py-4 px-8 rounded-full font-bold hover:scale-105 transition-all text-center">
                  OPEN IN GOOGLE MAPS
                </button>
             </div>
             <div className="w-full md:w-2/3 bg-neutral-700 relative">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200" 
                  alt="Map Placeholder" 
                  className="w-full h-full object-cover opacity-50 grayscale"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="p-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white text-center">
                      <MapPin size={48} className="text-hi-green mx-auto mb-4" />
                      <p className="font-bold">Interactive Map Preview</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocalArea;
