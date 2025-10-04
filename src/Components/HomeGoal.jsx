import React from 'react';
import { Link } from 'react-router-dom';

const MainGoalSection = () => {
  return (
    <section className="bg-black text-white py-8 sm:py-20 font-['Inter']" id="main-goal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
          
          {/* Left Column: Video/Image */}
          <div className="lg:w-1/2 relative">
            {/* Image container for the video preview */}
            <img
              src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/video-image.jpg"
              alt="Professional car wash service"
              className="w-full h-full object-cover"
            />
            </div>
          
          {/* Right Column: Text Content */}
          <div className="lg:w-1/2 p-8 lg:p-12 xl:p-16">
            
            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
              The Main Goal Of <span className="text-yellow-400 font-medium">Car Wash</span>
            </h2>
            
            {/* Decorative Line */}
            <div className="w-16 h-1 bg-yellow-400 mb-6"></div>
            
            {/* Description Paragraph 1 */}
            <p className="text-gray-400 mb-6 leading-relaxed text-lg">
              Car Wash provides you the best environmentally friendly spa service ever. We
              know out of the experience the best ways to give your car the showroom
              makeover it richly deserves. We are environment-friendly and care for our planet
              as much as we do for our customers.
            </p>
            
            {/* Description Paragraph 2 */}
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              Our goal has always been to use eco-friendly and biodegradable materials so
              that we remain as the best eco-friendly service provider.
            </p>
            
            {/* Read More Button */}
            <Link to='/blogs' className="bg-yellow-400 hover:bg-transparent hover:text-yellow-400 cursor-pointer border hover:border-yellow-400 text-black font-semibold py-3 px-8  rounded-3xl uppercase tracking-wider transition duration-300 transform hover:scale-105">
              Read More
            </Link>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainGoalSection;