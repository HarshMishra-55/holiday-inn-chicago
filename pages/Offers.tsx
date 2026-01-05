
import React from 'react';
import Hero from '../components/Common/Hero';
import { Tag, Calendar, UserPlus, Zap } from 'lucide-react';

const OFFERS_LIST = [
  {
    title: 'Advance Purchase Discount',
    description: 'Save up to 15% when you book your stay at least 7 days in advance. Perfect for planned trips!',
    requirements: 'Non-refundable, minimum 7 days lead time.',
    icon: <Zap />,
    badge: 'Best Value'
  },
  {
    title: 'Extended Stay Savings',
    description: 'The longer you stay, the more you save. Discounts applied for stays of 3+ nights.',
    requirements: 'Minimum 3 consecutive nights stay.',
    icon: <Calendar />,
    badge: 'Popular'
  },
  {
    title: 'IHG Member Exclusive',
    description: 'Special rates and bonus points available only for our One Rewards members.',
    requirements: 'Must be an IHG One Rewards Member.',
    icon: <UserPlus />,
    badge: 'Members Only'
  },
  {
    title: 'Seasonal Getaway',
    description: 'Experience the magic of Chicago and Tinley Park with our seasonal package including late checkout.',
    requirements: 'Subject to availability.',
    icon: <Tag />,
    badge: 'Limited Time'
  }
];

const Offers: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <Hero 
        title="Special Offers"
        subtitle="Exclusive rates and packages tailored for your visit."
        imageUrl="https://images.unsplash.com/photo-1605859466235-985bc884969e?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OFFERS_LIST.map((offer, i) => (
              <div key={i} className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-neutral-100 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-16 h-16 bg-hi-green text-white rounded-2xl flex items-center justify-center">
                      {/* Fix: Use any as generic type for ReactElement to allow size property in cloneElement */}
                      {React.cloneElement(offer.icon as React.ReactElement<any>, { size: 32 })}
                    </div>
                    <span className="bg-neutral-100 text-neutral-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                      {offer.badge}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{offer.title}</h3>
                  <p className="text-neutral-500 mb-6 leading-relaxed">
                    {offer.description}
                  </p>
                  <div className="p-4 bg-neutral-50 rounded-xl mb-8 border-l-4 border-hi-green">
                    <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">Stay Requirements</p>
                    <p className="text-sm text-neutral-700">{offer.requirements}</p>
                  </div>
                </div>
                <button className="w-full bg-hi-green text-white py-4 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-md">
                  BOOK THIS OFFER
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Rewards Strip */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="bg-hi-green rounded-[3rem] p-12 text-white flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="flex-grow relative z-10">
              <h2 className="text-4xl font-bold mb-4">IHG One Rewards</h2>
              <p className="text-xl opacity-90 max-w-xl">
                The faster way to points and rewards. Join for free and enjoy member rates, free Wi-Fi, and late checkout.
              </p>
            </div>
            <button className="whitespace-nowrap bg-white text-hi-green px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-2xl relative z-10">
              JOIN NOW
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;
