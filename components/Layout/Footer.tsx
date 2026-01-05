
import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { NAV_LINKS } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 text-neutral-400 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-hi-green rounded-md flex items-center justify-center text-white font-bold">HI</div>
              <div className="flex flex-col leading-none text-white">
                <span className="text-xs font-bold tracking-tighter uppercase">Holiday Inn</span>
                <span className="text-[10px] font-medium">Chicago – Tinley Park</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Modern hospitality meets comfort in the heart of Tinley Park. Experience elevated service near Chicago's best attractions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Explore</h4>
            <ul className="grid grid-cols-1 gap-3">
              {NAV_LINKS.slice(0, 6).map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-hi-green transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-hi-green w-5 h-5 flex-shrink-0" />
                <span className="text-sm">18320 North Creek Drive, Tinley Park, IL 60477</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-hi-green w-5 h-5 flex-shrink-0" />
                <span className="text-sm">+1 708-840-4300</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-hi-green w-5 h-5 flex-shrink-0" />
                <span className="text-sm">hitinleysales@wnwhospitality.com</span>
              </li>
            </ul>
          </div>

          {/* IHG Logo / Member Trust */}
          <div className="flex flex-col items-start lg:items-end">
             <div className="bg-white p-4 rounded-lg mb-4">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/IHG_logo_2021.svg/2560px-IHG_logo_2021.svg.png" 
                  alt="IHG One Rewards" 
                  className="h-8 object-contain"
                />
             </div>
             <p className="text-xs text-left lg:text-right italic">
               Earn points with every stay.<br />Join IHG One Rewards today.
             </p>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Holiday Inn Chicago – Tinley Park. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">ADA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
