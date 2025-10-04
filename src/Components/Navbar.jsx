import React, { useState, useEffect } from 'react';
import { Search, Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');
  const accentColor = "text-yellow-400";
  const primaryTextColor = "text-white";

  useEffect(() => {
    // Set active link based on current path
    setActiveLink(window.location.pathname);
    
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const navbarClasses = `
    fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out
    py-4
    ${scrolled ? 'bg-black/60 shadow-lg' : 'bg-black'}
  `;

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '/blogs' },
    { name: 'Contact', href: '/contact' }
  ];

  const handleLinkClick = (href) => {
    setActiveLink(href);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={navbarClasses}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center font-['Inter']">
          {/* Logo */}
          <div className="flex items-center">
            <div className={`text-3xl font-bold ${accentColor}`}>
              <a href='/'>
              <span className='text-white mr-1'>Car</span>Wash
              </a>
            </div>
          </div>
          
          {/* Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex space-x-6 text-lg font-medium">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a 
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`relative transition duration-200 ${
                      activeLink === item.href 
                        ? `${accentColor} font-semibold` 
                        : `${primaryTextColor} hover:${accentColor}`
                    }`}
                  >
                    {item.name}
                    {/* Active indicator underline */}
                    {activeLink === item.href && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-yellow-400 rounded-full"></span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
            {/* Search Icon */}
            <Search className={`w-5 h-5 cursor-pointer ${primaryTextColor} hover:${accentColor}`} />
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <Search className={`w-5 h-5 cursor-pointer ${primaryTextColor} hover:${accentColor}`} />
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md ${primaryTextColor} hover:bg-gray-800`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/90 backdrop-blur-sm">
          <div className="flex flex-col h-full pt-20 pb-6 px-6">
            <div className="flex flex-col space-y-6">
              <div className="flex items-center justify-center mb-6">
                <div className={`text-3xl font-bold ${accentColor}`}>
                  <span className='text-white mr-1'>Car</span>Wash
                </div>
              </div>
              
              {/* Phone number - only visible in mobile menu */}
              <div className="flex items-center justify-center mb-6 bg-gray-800 py-3 px-4 rounded-lg">
                <Phone className="w-5 h-5 mr-2 text-yellow-400" />
                <span className="text-gray-300">+64 345 132 098</span>
              </div>
              
              <ul className="flex flex-col space-y-4 text-center">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a 
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      className={`block py-2 text-lg font-medium transition duration-200 ${
                        activeLink === item.href 
                          ? `${accentColor} font-semibold` 
                          : `${primaryTextColor} hover:${accentColor}`
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 flex justify-center">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-full transition duration-300">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;