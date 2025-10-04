import React from 'react';
import { Quote } from 'lucide-react';

const TestimonialSection = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Customer <span className="text-yellow-500">Testimonials</span>
          </h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear what our satisfied customers have to say about our services
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-stretch lg:space-x-12">
          {/* Left Side: Testimonial/Quote */}
          <div className="lg:w-1/2 flex flex-col justify-center mb-10 lg:mb-0">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg relative">
              <Quote className="absolute top-4 left-4 w-8 h-8 text-yellow-500 opacity-30" />
              
              <blockquote className="text-gray-700 italic text-lg md:text-xl leading-relaxed mb-8 relative pl-8">
                "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore.
                Phasellus viverra nulla ut metus varius laoreet rhoncus.
                Maecenas tempus, tellus eget condimentum rhoncus, sem quam
                semper libero, sit amet adipiscing sem neque sed ipsum."
              </blockquote>

              <div className="flex items-center space-x-4 mt-4 pl-8">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-500 shadow-md flex-shrink-0">
                  <img
                    src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/testimonial-4.jpg"
                    alt="Van Lee"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-gray-900">VAN LEE</p>
                  <p className="text-sm text-gray-600">Business / Prime Industry</p>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="lg:w-1/2 relative flex-shrink-0">
            <div className="relative overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/contact-img.jpg"
                alt="Two mechanics smiling"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-yellow-500 text-white font-bold py-2 px-4 rounded-lg shadow-lg transform rotate-3">
              <div className="flex items-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                5-Star Service
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSection;