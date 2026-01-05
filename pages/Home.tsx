
import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Common/Hero';
import { TRUST_FEATURES, ROOMS_DATA } from '../constants';
import { ArrowRight, ChevronRight, Star } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <Hero 
        title="Welcome to Holiday Inn Chicago – Tinley Park"
        subtitle="Comfort, convenience, and modern hospitality just steps from the Convention Center"
        imageUrl="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000"
        ctaText="BOOK YOUR STAY"
        ctaPath="/rooms"
      />

      {/* Trust Strip */}
      <section className="bg-white py-12 border-b border-neutral-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {TRUST_FEATURES.map((feature, i) => (
              <div key={i} className="flex flex-col items-center group">
                <div className="p-4 bg-neutral-50 rounded-full text-hi-green mb-3 group-hover:bg-hi-green group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Story */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1517840901100-8179e982ad93?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Lobby" 
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-hi-green/10 rounded-full -z-0 blur-3xl"></div>
            </div>
            <div>
              <span className="text-hi-green font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Designed for Modern Travelers</h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                With 108 modern guest rooms and a full suite of premium amenities, the Holiday Inn Chicago – Tinley Park is your premier choice for business and leisure. Perfectly positioned directly across from the Tinley Park Convention Center, we offer the perfect blend of productivity and relaxation.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-3">
                  <Star className="text-hi-green fill-hi-green" size={18} />
                  <span className="font-medium">108 Well-appointed Guest Rooms</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="text-hi-green fill-hi-green" size={18} />
                  <span className="font-medium">Direct Access to Credit One Amphitheatre</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Star className="text-hi-green fill-hi-green" size={18} />
                  <span className="font-medium">Premium IHG One Rewards Experience</span>
                </li>
              </ul>
              <Link to="/amenities" className="inline-flex items-center text-hi-green font-bold hover:translate-x-2 transition-transform">
                LEARN MORE ABOUT US <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-hi-green font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Accommodations</span>
              <h2 className="text-4xl md:text-5xl font-bold">Stay in Luxury</h2>
            </div>
            <Link to="/rooms" className="px-8 py-3 border-2 border-hi-green text-hi-green font-bold rounded-full hover:bg-hi-green hover:text-white transition-all">
              VIEW ALL ROOMS
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS_DATA.map((room) => (
              <div key={room.id} className="group cursor-pointer">
                <div className="relative h-96 overflow-hidden rounded-2xl mb-6">
                  <img 
                    src={room.imageUrl} 
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold uppercase">
                    {room.size}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-hi-green transition-colors">{room.name}</h3>
                <p className="text-neutral-500 line-clamp-2">{room.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining Preview */}
      <section className="relative py-32 bg-neutral-900 text-white overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1550966841-391ad55a0b84?auto=format&fit=crop&q=80&w=1600)' }}
        />
        <div className="container mx-auto px-4 relative z-10 text-center">
            <span className="text-hi-green font-bold uppercase tracking-[0.2em] text-sm mb-6 block">On-Site Dining</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-8 italic">Toast to Toast</h2>
            <p className="text-xl max-w-2xl mx-auto mb-12 opacity-80 leading-relaxed">
              Experience modern casual dining from sunrise to sunset. Join us for chef-curated breakfasts, sophisticated dinners, and craft cocktails in a relaxed, business-friendly atmosphere.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/dining" className="bg-hi-green hover:bg-hi-green/90 text-white px-10 py-4 rounded-full font-bold transition-all">
                EXPLORE DINING
              </Link>
              <Link to="/contact" className="bg-transparent border border-white/30 hover:bg-white/10 text-white px-10 py-4 rounded-full font-bold transition-all">
                BOOK A TABLE
              </Link>
            </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-hi-green py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready for an Unforgettable Stay?</h2>
          <p className="text-xl mb-12 opacity-90 max-w-xl mx-auto">Book direct for the lowest price guarantee and exclusive IHG One Rewards benefits.</p>
          <Link to="/rooms" className="bg-white text-hi-green px-12 py-5 rounded-full font-bold text-lg hover:bg-neutral-100 transition-all shadow-xl">
            CHECK AVAILABILITY
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
