
import React from 'react';
import Hero from '../components/Common/Hero';
import { Users, Layout, Video, Coffee, Send } from 'lucide-react';

const Meetings: React.FC = () => {
  return (
    <div className="bg-neutral-50 animate-fade-in">
      <Hero 
        title="Meetings & Events"
        subtitle="Modern event spaces for successful business gatherings and social celebrations."
        imageUrl="https://images.unsplash.com/photo-1517457373958-b7bdd458ad20?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
               <h2 className="text-4xl font-bold mb-8">Flexible Venue Solutions</h2>
               <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                 Our 600 sq. ft. meeting space is designed for versatility, comfortably accommodating up to 70 guests. Located across from the Tinley Park Convention Center, we are the ideal hub for breakout sessions, training seminars, and private banquets.
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-hi-green"><Layout /></div>
                    <div>
                      <h4 className="font-bold">600 Sq. Ft.</h4>
                      <p className="text-xs text-neutral-500 uppercase">Total Space</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-hi-green"><Users /></div>
                    <div>
                      <h4 className="font-bold">Up to 70 Guests</h4>
                      <p className="text-xs text-neutral-500 uppercase">Capacity</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-hi-green"><Video /></div>
                    <div>
                      <h4 className="font-bold">AV Technology</h4>
                      <p className="text-xs text-neutral-500 uppercase">On-site Support</p>
                    </div>
                 </div>
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-hi-green"><Coffee /></div>
                    <div>
                      <h4 className="font-bold">Full Catering</h4>
                      <p className="text-xs text-neutral-500 uppercase">Custom Menus</p>
                    </div>
                 </div>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=600" alt="Meeting Room" className="rounded-2xl h-80 w-full object-cover" />
               <img src="https://images.unsplash.com/photo-1544928147-79723465d48e?auto=format&fit=crop&q=80&w=600" alt="Catering" className="rounded-2xl h-80 w-full object-cover mt-12" />
            </div>
          </div>
        </div>
      </section>

      {/* RFP Form */}
      <section className="py-24 bg-neutral-50">
        <div className="container mx-auto px-4 max-w-4xl">
           <div className="bg-white p-12 rounded-[2rem] shadow-2xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Request a Proposal</h2>
                <p className="text-neutral-500">Tell us about your event, and our dedicated sales team will get back to you with a custom quote.</p>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-sm font-bold text-neutral-700">Full Name</label>
                   <input type="text" className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-hi-green" placeholder="John Doe" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-bold text-neutral-700">Email Address</label>
                   <input type="email" className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-hi-green" placeholder="john@example.com" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-bold text-neutral-700">Event Date</label>
                   <input type="date" className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-hi-green" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-bold text-neutral-700">Expected Guests</label>
                   <input type="number" className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-hi-green" placeholder="70" />
                 </div>
                 <div className="md:col-span-2 space-y-2">
                   <label className="text-sm font-bold text-neutral-700">Event Details</label>
                   <textarea className="w-full p-4 bg-neutral-50 rounded-xl border border-neutral-200 focus:outline-hi-green h-32" placeholder="Brief description of your event requirements..."></textarea>
                 </div>
                 <button className="md:col-span-2 bg-hi-green text-white py-5 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all flex items-center justify-center space-x-3">
                   <Send size={20} />
                   <span>SUBMIT REQUEST</span>
                 </button>
              </form>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Meetings;
