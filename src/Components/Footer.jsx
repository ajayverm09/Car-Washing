import React, { useState, useEffect } from 'react';
import { Phone, Mail, ArrowRight, MapPin, Clock, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  const accentColor = "text-yellow-400";
  const secondaryTextColor = "text-gray-400";
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Show/hide back to top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ContactItem = ({ Icon, text, link }) => (
    <div className="flex items-center space-x-3 mb-2">
      <Icon className={`w-5 h-5 ${accentColor}`} />
      <a href={link} className={`${secondaryTextColor} hover:text-white transition duration-300 text-sm md:text-base`}>
        {text}
      </a>
    </div>
  );

  const OpeningHour = ({ day, time }) => (
    <div className="flex justify-between mb-1">
      <span className={`${secondaryTextColor} text-sm md:text-base`}>{day}</span>
      <span className={`${secondaryTextColor} font-semibold text-sm md:text-base`}>{time}</span>
    </div>
  );

  const SocialIcon = ({ Icon, href, label }) => (
    <a 
      href={href} 
      className={`${secondaryTextColor} hover:text-yellow-400 transition duration-300`}
      aria-label={label}
    >
      <Icon className="w-5 h-5" />
    </a>
  );

  const QuickLink = ({ text, href }) => (
    <li className="mb-2">
      <a 
        href={href} 
        className={`${secondaryTextColor} hover:text-white transition duration-300 flex items-center text-sm md:text-base`}
      >
        <ArrowRight className="w-4 h-4 mr-2" />
        {text}
      </a>
    </li>
  );

  // Back to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-black text-white font-['Inter'] relative pt-12">
      {/* Decorative top border */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        
        {/* Top Section: Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-10">

          {/* Column 1: Car Wash Info */}
          <div className="lg:col-span-2">
            <a href='/'>
            <h3 className={`text-2xl font-bold mb-4 ${accentColor}`}> <span className='text-white mr-1'>Car</span>Wash</h3>
            </a>
            <p className={`${secondaryTextColor} mb-6 text-sm md:text-base`}>
              Using state of the art technology, we undertake car wash and servicing of your dream machine. We know how much you value your vehicle. We match your expectations when you leave your car under our care. We restore the originality of your car.
            </p>
            <div className="space-y-3">
              <ContactItem 
                Icon={Phone} 
                text="+ 64 345 132 098" 
                link="tel:+64345132098"
              />
              <ContactItem 
                Icon={Mail} 
                text="admin@carwash.com" 
                link="mailto:admin@carwash.com"
              />
              <ContactItem 
                Icon={MapPin} 
                text="123 Car Care Ave, Auto City" 
                link="#"
              />
            </div>
          </div>

          {/* Column 2: Opening Hours */}
          <div>
            <h4 className={`text-xl font-bold mb-4 flex items-center ${accentColor}`}>
              <Clock className="w-5 h-5 mr-2" />
              <span className='text-white mr-1'>Opening</span>
               Hours
            </h4>
            <div className="space-y-1 mb-6">
              <OpeningHour day="Monday - Friday" time="09.00 - 20.00 hrs" />
              <OpeningHour day="Saturday" time="10.00 - 18.00 hrs" />
              <OpeningHour day="Sunday" time="10.00 - 16.00 hrs" />
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className={`text-xl font-bold mb-4 ${accentColor}`}>
                <span className='text-white mr-1'>Quick </span>Links</h4>
            <ul className="space-y-2">
              <QuickLink text="About" href="/about" />
              <QuickLink text="Blogs" href="/blogs" />
              <QuickLink text="Contact" href="/contact" />
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gray-900 rounded-lg p-6 mb-10 border border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 md:mr-6">
              <h3 className={`text-xl font-bold mb-2 ${accentColor}`}>
                <span className='text-white'>Newsletter</span> Signup</h3>
              <p className={`${secondaryTextColor} text-sm md:text-base max-w-md`}>
                Get weekly updates about new offers and discounts.
              </p>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); console.log('Signup attempted'); }} className="relative w-full md:w-auto">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full md:w-64 bg-black border border-gray-700 hover:border-white rounded-full py-3 px-4 pr-10 focus:outline-none focus:border-yellow-400 transition duration-300 text-base"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-full text-yellow-400 hover:text-white transition duration-300"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Separator Line */}
        <hr className="border-t border-gray-800 my-8" />

        {/* Bottom Bar: Copyright, Social & Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Copyright */}
          <p className={`${secondaryTextColor} text-sm mb-4 md:mb-0`}>
            Car Wash © {new Date().getFullYear()}. All Rights Reserved.
          </p>

          {/* Social Media Icons */}
          <div className="flex space-x-4 mb-4 md:mb-0">
            <SocialIcon Icon={Facebook} href="#" label="Facebook" />
            <SocialIcon Icon={Twitter} href="#" label="Twitter" />
            <SocialIcon Icon={Instagram} href="#" label="Instagram" />
            <SocialIcon Icon={Youtube} href="#" label="YouTube" />
          </div>

          {/* Footer Navigation Links - Removed Home, About, Blogs, Contact */}
          <nav>
            <ul className="flex flex-wrap justify-center gap-4 text-sm">
              <li>
                <a 
                  href="#privacy" 
                  className={`${secondaryTextColor} hover:text-yellow-400 transition duration-300`}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="#terms" 
                  className={`${secondaryTextColor} hover:text-yellow-400 transition duration-300`}
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      
      {/* Floating Back to Top Button with sliding icon animation */}
      {showBackToTop && (
        <button 
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-16 h-16 gap-5 bg-yellow-500 text-black rounded-full shadow-lg hover:bg-yellow-400 transition duration-300 z-50 flex items-center justify-center overflow-hidden group"
          aria-label="Back to top"
        >
          {/* Default icon (totop-after.png) */}
          <span className="absolute transition-transform duration-300 group-hover:-translate-y-full">
            <img 
              src="https://dtcarwash.wpengine.com/wp-content/themes/car-wash/images/totop-after.png" 
              alt="Back to top" 
              className="w-6 h-10 mb-2"
            />
          </span>
          {/* Second icon (totop-before.png) that appears on hover */}
          <span className="absolute transition-transform duration-300 translate-y-full group-hover:translate-y-0">
            <img 
              src="https://dtcarwash.wpengine.com/wp-content/themes/car-wash/images/totop-before.png" 
              alt="Back to top" 
              className="w-6 h-10 mt-5"
            />
          </span>
        </button>
      )}
    </footer>
  );
};

export default Footer;