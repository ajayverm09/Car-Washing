import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';

const TestimonialSlider = () => {
  // Static data for at least 3 testimonials
  const testimonials = [
    {
      id: 0,
      quote: "Quisque volutpat mattis eros. Nullam malesuada erat ut ki diami la dhuddu pochu turpis. Suspendisse urna nibh, viverra non, semper suscipit, posuere a, pede. Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet orci.",
      name: "Johnny Dep",
      title: "Founder of Ramsey & Co",
      avatar: "https://placehold.co/100x100/f59e0b/ffffff?text=JD", // Placeholder for avatar
    },
    {
      id: 1,
      quote: "Our car looks brand new! The attention to detail, especially on the interior detailing, was exceptional. I highly recommend their Total Care package for anyone wanting a showroom finish.",
      name: "Sarah Chen",
      title: "Local Business Owner",
      avatar: "https://placehold.co/100x100/10b981/ffffff?text=SC", // Placeholder for avatar
    },
    {
      id: 2,
      quote: "The quicker service guarantee is real. I dropped my SUV off in the morning and had it back gleaming by the afternoon. Plus, the staff are always friendly and professional.",
      name: "Marcus Jones",
      title: "Satisfied Client",
      avatar: "https://placehold.co/100x100/3b82f6/ffffff?text=MJ", // Placeholder for avatar
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Simple handler to simulate slider movement (for visual context)
  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // The main section uses a large, dark background to match the source image.
  return (
    <section className="bg-black py-20 min-h-[550px] flex items-center justify-center relative overflow-hidden">
      
      {/* Background Effect - Updated background image */}
      <div className="absolute inset-0 z-0" 
           style={{ 
             backgroundImage: `url('https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/page-title.jpg')`, 
             backgroundSize: 'cover', 
             backgroundPosition: 'center',
             opacity: 0.4
           }}>
      </div>

      {/* Testimonial Content Area */}
      <div className="relative w-full max-w-4xl px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Slider Frame */}
        <div className="relative bg-[#1E2327] p-8 sm:p-12 rounded-lg shadow-2xl backdrop-blur-md border border-gray-700 overflow-hidden">
          
          {/* Background Image inside testimonial card - Updated to a working image */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url('https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/testimonial-content-bg.jpg?id=7921')` }}
          ></div>
          
          {/* Testimonial Text & Info */}
          <div className="text-center text-white transition-opacity duration-700 relative z-10">
            {/* The active testimonial is displayed */}
            <div className="flex justify-center mb-6">
              <img
                src={testimonials[activeIndex].avatar}
                alt={`${testimonials[activeIndex].name}'s avatar`}
                className="w-20 h-20 rounded-full object-cover border-4 border-yellow-500"
              />
            </div>

            <p className="text-xl font-semibold text-yellow-500 mb-2">
              {testimonials[activeIndex].name}
            </p>
            <p className="text-sm text-gray-400 mb-8">
              {testimonials[activeIndex].title}
            </p>
            
            <blockquote className="italic text-gray-200 text-lg leading-relaxed">
              <span className="text-2xl font-serif text-yellow-500 mr-2">"</span>
              {testimonials[activeIndex].quote}
              <span className="text-2xl font-serif text-yellow-500 ml-2">"</span>
            </blockquote>
          </div>
          
          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-12 relative z-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === activeIndex ? 'bg-yellow-500' : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Navigation Arrows (Outside the main card) */}
        <button 
          onClick={prevSlide}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-4 sm:-ml-8 bg-gray-900 bg-opacity-80 p-3 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-all duration-300 z-20"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 sm:-mr-8 bg-gray-900 bg-opacity-80 p-3 rounded-full text-white hover:bg-yellow-500 hover:text-black transition-all duration-300 z-20"
          aria-label="Next testimonial"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
};

export default TestimonialSlider;