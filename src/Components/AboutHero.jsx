import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const AboutHero = () => {
  return (
    <div className="relative bg-black text-white py-20 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Background image */}
        <div className="absolute inset-0 bg-cover bg-center bg-[url('https://images.pexels.com/photos/6873073/pexels-photo-6873073.jpeg')]"></div>
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-yellow-400">About Us</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-light mb-6">
            About <span className="text-yellow-400 font-medium">Our Company</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
            We're passionate about delivering exceptional automotive care with a commitment to quality, innovation, and customer satisfaction.
          </p>
          
          {/* Divider */}
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-10"></div>
          
          {/* Description */}
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Founded with a vision to revolutionize car care, we've grown from a small local business to a trusted name in automotive detailing and maintenance. Our team of experts combines years of experience with cutting-edge technology to provide services that exceed expectations.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/blogs" 
              className="px-8 py-3 bg-yellow-400 text-black border border-yellow-400 hover:text-yellow-400 font-medium rounded-lg hover:bg-transparent transition-colors duration-300 inline-flex items-center justify-center"
            >
              More About us
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-3 bg-transparent border border-yellow-400 text-yellow-400 font-medium rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300 inline-flex items-center justify-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-16 h-16 rounded-full border-4 border-yellow-400/20"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full border-4 border-yellow-400/20"></div>
    </div>
  );
};

export default AboutHero;
