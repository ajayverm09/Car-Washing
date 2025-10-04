import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const AboutCarWash = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const features = [
    {
      title: "Quite and peaceful location near the nature",
      description: "Our facility is nestled in a serene natural setting, providing a calming environment while you wait for your car."
    },
    {
      title: "Shopping and fitness center right inside the complex",
      description: "While your car is being serviced, enjoy our on-site shopping and fitness facilities."
    },
    {
      title: "Lot of parking places, even for your visitors",
      description: "Ample parking space is available for both customers and visitors, ensuring convenience for everyone."
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 bg-black font-['Inter']" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
          
          {/* Left Column: Text Content */}
          <div className="lg:w-1/2 p-6 sm:p-8 lg:p-12 xl:p-16">
            
            {/* Title Section */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-6 sm:mb-10">
              About <span className="text-yellow-400 font-medium">CarWash</span>
            </h1>
            
            {/* The Car Wash Appointment Section */}
            <div className="mb-8 sm:mb-10">
              <div className="flex justify-between items-center pb-2 border-b border-gray-800">
                <h2 className="text-lg sm:text-xl font-medium text-gray-300">The Car Wash Appointment</h2>
                <span className="w-10 h-0.5 bg-yellow-400"></span>
              </div>
              
              {/* Service Description */}
              <p className="mt-3 sm:mt-4 text-gray-400 leading-relaxed text-base sm:text-lg">
                Our service is not just a wash as it is a real treatment for your
                car. The car gets a rebirth due to our <span className="text-yellow-400 font-medium">CCS</span> which is truly
                regenerative therapy. Research has shown, <span className="text-yellow-400 font-medium">steam pressure cleaning</span>
                prevents corrosion for a period of <span className="text-yellow-400 font-medium">2 years</span> when
                compared to the regular use of water for cleaning.
              </p>
            </div>
            
            {/* Accordion Items */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className={`border rounded-xl overflow-hidden transition-all duration-300 ${
                    openIndex === index 
                      ? 'bg-gray-800 border-yellow-400 shadow-lg' 
                      : 'border-gray-800 hover:border-yellow-400/50'
                  }`}
                >
                  <button
                    className="flex justify-between items-center w-full p-4 text-left"
                    onClick={() => toggleAccordion(index)}
                  >
                    <p className={`font-medium text-base sm:text-lg ${
                      openIndex === index 
                        ? 'text-yellow-400' 
                        : 'text-gray-300'
                    }`}>
                      {feature.title}
                    </p>
                    {openIndex === index ? (
                      <Minus className="w-5 h-5 text-yellow-400 flex-shrink-0 ml-2" />
                    ) : (
                      <Plus className="w-5 h-5 text-gray-500 flex-shrink-0 ml-2" />
                    )}
                  </button>
                  
                  {openIndex === index && (
                    <div className="px-4 pb-4 pt-2 bg-gray-800/50">
                      <p className="text-gray-300 text-sm sm:text-base">{feature.description}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column: Image */}
          <div className="lg:w-1/2 relative">
            {/* Image with fixed aspect ratio for mobile */}
            <div className="lg:h-full aspect-w-16 aspect-h-9 lg:aspect-auto">
              <img
                src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/boy-washing-car.jpg?id=9798"
                alt="Professional car wash service"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default AboutCarWash;