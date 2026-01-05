
import React from 'react';
import Hero from '../components/Common/Hero';
import { AMENITIES_LIST } from '../constants';

const Amenities: React.FC = () => {
  return (
    <div className="pb-20 animate-fade-in">
      <Hero 
        title="Elevated Amenities"
        subtitle="Everything you need for a seamless and comfortable stay."
        imageUrl="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000"
      />

      {/* Main Amenities Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {AMENITIES_LIST.map((group, idx) => (
              <div key={idx}>
                <h2 className="text-3xl font-bold mb-12 flex items-center">
                  <span className="w-12 h-1 bg-hi-green mr-4"></span>
                  {group.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {group.items.map((item, i) => (
                    <div key={i} className="p-8 bg-neutral-50 rounded-3xl border border-neutral-100 hover:shadow-xl transition-all group">
                      <div className="w-14 h-14 bg-hi-green/10 rounded-2xl flex items-center justify-center text-hi-green mb-6 group-hover:bg-hi-green group-hover:text-white transition-all">
                        {/* Fix: Use any as generic type for ReactElement to allow size property in cloneElement */}
                        {React.cloneElement(item.icon as React.ReactElement<any>, { size: 28 })}
                      </div>
                      <h3 className="text-xl font-bold mb-3">{item.name}</h3>
                      <p className="text-neutral-500 leading-relaxed">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Feature: Pool & Gym */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
             <div>
               <h2 className="text-4xl font-serif font-bold mb-8">Recharge & Relax</h2>
               <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                 Take a dip in our indoor heated pool, open daily from 6:00 AM to 10:00 PM. Looking to keep your routine? Our 24-hour fitness center is equipped with high-end cardio machines and strength training equipment.
               </p>
               <div className="grid grid-cols-2 gap-4">
                 <div className="border border-neutral-800 p-6 rounded-2xl">
                   <h4 className="text-hi-green font-bold mb-2">Pool Hours</h4>
                   <p className="text-sm">06:00 AM - 10:00 PM</p>
                 </div>
                 <div className="border border-neutral-800 p-6 rounded-2xl">
                   <h4 className="text-hi-green font-bold mb-2">Fitness</h4>
                   <p className="text-sm">24/7 Guest Access</p>
                 </div>
               </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600" alt="Pool" className="rounded-2xl h-64 w-full object-cover mt-8" />
               <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600" alt="Gym" className="rounded-2xl h-64 w-full object-cover" />
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
