
import React from 'react';
import Hero from '../components/Common/Hero';
import { Phone, Mail, MapPin, MessageSquare, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-neutral-50 animate-fade-in pb-20">
      <Hero 
        title="Get In Touch"
        subtitle="We're here to help you plan your perfect visit to Tinley Park."
        imageUrl="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&q=80&w=2000"
      />

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-1 space-y-12">
               <div>
                  <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                  <div className="space-y-8">
                     <div className="flex items-start space-x-6">
                        <div className="bg-hi-green p-4 rounded-2xl text-white shadow-lg"><MapPin /></div>
                        <div>
                           <h4 className="font-bold text-lg mb-1">Our Address</h4>
                           <p className="text-neutral-500 leading-relaxed">
                              18320 North Creek Drive<br />Tinley Park, IL 60477
                           </p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-6">
                        <div className="bg-hi-green p-4 rounded-2xl text-white shadow-lg"><Phone /></div>
                        <div>
                           <h4 className="font-bold text-lg mb-1">Phone Number</h4>
                           <p className="text-neutral-500 text-lg">+1 708-840-4300</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-6">
                        <div className="bg-hi-green p-4 rounded-2xl text-white shadow-lg"><Mail /></div>
                        <div>
                           <h4 className="font-bold text-lg mb-1">Email Inquiry</h4>
                           <p className="text-neutral-500">hitinleysales@wnwhospitality.com</p>
                        </div>
                     </div>
                     <div className="flex items-start space-x-6">
                        <div className="bg-hi-green p-4 rounded-2xl text-white shadow-lg"><Clock /></div>
                        <div>
                           <h4 className="font-bold text-lg mb-1">Front Desk</h4>
                           <p className="text-neutral-500">Available 24 Hours / 7 Days</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
               <div className="bg-white p-12 rounded-[2rem] shadow-xl border border-neutral-100">
                  <div className="flex items-center space-x-4 mb-10">
                     <div className="w-12 h-1 bg-hi-green"></div>
                     <h2 className="text-3xl font-bold">Send us a Message</h2>
                  </div>
                  <form className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-600 uppercase tracking-widest">Your Name</label>
                        <input type="text" className="w-full p-5 bg-neutral-50 rounded-2xl border border-neutral-100 focus:bg-white focus:border-hi-green outline-none transition-all" placeholder="Enter your full name" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold text-neutral-600 uppercase tracking-widest">Email Address</label>
                        <input type="email" className="w-full p-5 bg-neutral-50 rounded-2xl border border-neutral-100 focus:bg-white focus:border-hi-green outline-none transition-all" placeholder="name@email.com" />
                     </div>
                     <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-neutral-600 uppercase tracking-widest">Inquiry Type</label>
                        <select className="w-full p-5 bg-neutral-50 rounded-2xl border border-neutral-100 focus:bg-white focus:border-hi-green outline-none transition-all appearance-none">
                           <option>General Inquiry</option>
                           <option>Room Reservation</option>
                           <option>Meetings & Events</option>
                           <option>Group Bookings</option>
                           <option>Lost & Found</option>
                        </select>
                     </div>
                     <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-neutral-600 uppercase tracking-widest">Your Message</label>
                        <textarea className="w-full p-5 bg-neutral-50 rounded-2xl border border-neutral-100 focus:bg-white focus:border-hi-green outline-none transition-all h-40 resize-none" placeholder="How can we help you?"></textarea>
                     </div>
                     <button className="md:col-span-2 bg-hi-green text-white py-6 rounded-full font-bold text-lg hover:bg-opacity-90 hover:-translate-y-1 shadow-2xl transition-all flex items-center justify-center space-x-4">
                        <MessageSquare size={24} />
                        <span>SEND MESSAGE</span>
                     </button>
                  </form>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map Visual */}
      <section className="container mx-auto px-4 mt-20">
         <div className="rounded-[3rem] overflow-hidden shadow-2xl h-[500px] border-8 border-white">
             <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2983.332308006421!2d-87.77977452336336!3d41.56201397127827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e159194e8a157%3A0x6334f59868c2ec17!2sHoliday%20Inn%20Chicago%20-%20Tinley%20Park%2C%20an%20IHG%20Hotel!5e0!3m2!1sen!2sus!4v1709424856000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
         </div>
      </section>
    </div>
  );
};

export default Contact;
