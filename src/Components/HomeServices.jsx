import React from "react";
import { Droplets, Car, Shield, Leaf, Sparkles, Settings } from "lucide-react";

const ServicesGrid = () => {
  // Array of service data with proper icons
  const services = [
    {
      name: "OPTI COAT",
      icon: <Droplets className="w-16 h-16" />,
      description: "Advanced ceramic coating for ultimate paint protection",
    },
    {
      name: "CAR DETAILING",
      icon: <Sparkles className="w-16 h-16" />,
      description: "Comprehensive interior and exterior detailing",
    },
    {
      name: "CAR WASHING",
      icon: <Car className="w-16 h-16" />,
      description: "Professional washing with premium products",
    },
    {
      name: "ECO FRIENDLY",
      icon: <Leaf className="w-16 h-16" />,
      description: "Sustainable cleaning methods and products",
    },
    {
      name: "EXTERIOR CLEANING",
      icon: <Shield className="w-16 h-16" />,
      description: "Thorough exterior cleaning and protection",
    },
    {
      name: "WHEEL ALIGN",
      icon: <Settings className="w-16 h-16" />,
      description: "Precision wheel alignment and balancing",
    },
  ];

  return (
    <section className="py-8 bg-black font-['Inter']" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            Our <span className="text-yellow-400 font-medium">Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We offer a comprehensive range of car care services to keep your
            vehicle looking its best.
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-6"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`
                bg-gray-900 
                border border-gray-800 
                rounded-xl p-8 
                flex flex-col items-center justify-center 
                text-center 
                transition-all duration-300 ease-in-out
                cursor-pointer
                group
                hover:border-yellow-400
                hover:shadow-lg
                hover:shadow-yellow-400/10
                hover:bg-gray-800
              `}
            >
              {/* Icon Container */}
              <div
                className={`
                mb-6 flex items-center justify-center w-20 h-20 rounded-full 
                bg-gray-800 
                group-hover:bg-yellow-400 
                transition-all duration-300
                group-hover:shadow-lg group-hover:shadow-yellow-400/30
              `}
              >
                <div className="text-yellow-400 group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Service Name */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300">
                {service.name}
              </h3>

              {/* Service Description */}
              <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">
                {service.description}
              </p>

              {/* Decorative Element */}
              <div className="mt-6 flex justify-center">
                <div className="w-12 h-1 bg-gray-800 rounded-full group-hover:w-16 group-hover:bg-yellow-400 transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
