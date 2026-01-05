
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" onClick={closeMenu} className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-hi-green rounded-lg flex items-center justify-center text-white font-bold text-xl">HI</div>
          <div className={`flex flex-col leading-none ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
            <span className="text-sm font-bold tracking-tighter uppercase">Holiday Inn</span>
            <span className="text-xs font-medium">Chicago – Tinley Park</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold tracking-wide hover:text-hi-green transition-colors ${
                location.pathname === link.path 
                  ? 'text-hi-green' 
                  : isScrolled ? 'text-neutral-700' : 'text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/rooms" 
            className="bg-hi-green text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-opacity-90 transition-all shadow-lg"
          >
            BOOK NOW
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`lg:hidden p-2 rounded-md ${isScrolled ? 'text-neutral-900' : 'text-white'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out pt-24 px-6 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col space-y-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className="text-2xl font-serif font-bold text-neutral-800 border-b border-neutral-100 pb-2"
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/rooms" 
            onClick={closeMenu}
            className="bg-hi-green text-white text-center py-4 rounded-xl font-bold text-lg"
          >
            BOOK YOUR STAY
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
