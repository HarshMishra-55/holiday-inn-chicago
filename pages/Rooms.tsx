
import React from 'react';
import Hero from '../components/Common/Hero';
import { ROOMS_DATA } from '../constants';
import { Check, Info } from 'lucide-react';

const Rooms: React.FC = () => {
  return (
    <div className="bg-neutral-50 pb-20 animate-fade-in">
      <Hero 
        title="Rooms & Suites"
        subtitle="Spacious accommodations designed for your absolute comfort."
        imageUrl="https://images.unsplash.com/photo-1578683010236-d716f97596d8?auto=format&fit=crop&q=80&w=2000"
      />

      <div className="container mx-auto px-4 py-20">
        <div className="space-y-32">
          {ROOMS_DATA.map((room, index) => (
            <div key={room.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}>
              <div className="w-full lg:w-1/2">
                <div className="relative group overflow-hidden rounded-3xl shadow-2xl">
                  <img 
                    src={room.imageUrl} 
                    alt={room.name} 
                    className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg">
                    <p className="text-hi-green font-bold text-lg">{room.size}</p>
                    <p className="text-xs text-neutral-500 uppercase font-bold tracking-widest">Floor Area</p>
                  </div>
                </div>
              </div>
              
              <div className="w-full lg:w-1/2">
                <h2 className="text-4xl font-bold mb-6">{room.name}</h2>
                <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                  {room.description} Our rooms are designed with the modern traveler in mind, combining ergonomic workspaces with plush bedding and high-tech amenities.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {room.features.map((feature, i) => (
                    <div key={i} className="flex items-center space-x-3 text-neutral-700">
                      <div className="w-6 h-6 rounded-full bg-hi-green/10 flex items-center justify-center">
                        <Check size={14} className="text-hi-green" />
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-hi-green text-white px-10 py-4 rounded-full font-bold hover:bg-opacity-90 transition-all">
                    BOOK THIS ROOM
                  </button>
                  <button className="flex items-center justify-center space-x-2 border-2 border-neutral-200 px-10 py-4 rounded-full font-bold hover:border-hi-green hover:text-hi-green transition-all">
                    <Info size={20} />
                    <span>VIEW DETAILS</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accessibility Section */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-10">Accessibility Features</h2>
          <p className="text-neutral-500 mb-12">
            We are committed to providing an inclusive experience for all our guests. Our accessible rooms include the following features:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Wheelchair Access', 'Grab Bars', 'Accessible Showers', 'Visual Alarms'].map((item, i) => (
              <div key={i} className="p-6 bg-neutral-50 rounded-2xl border border-neutral-100 font-bold text-neutral-800">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
