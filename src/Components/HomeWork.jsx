import React from 'react';
import { Bell, Car, Wrench, Key } from 'lucide-react';

const HowWeWork = () => {
  const steps = [
    {
      icon: <Bell className="w-8 h-8" />,
      stage: '1. STAGE',
      title: 'Contacting Us',
      description:
        'Call us for a pickup or drive straight up to our workshop and leave the car under our care. We always exceed your expectations!',
    },
    {
      icon: <Car className="w-8 h-8" />,
      stage: '2. STAGE',
      title: 'Car Care System-CCS',
      description:
        'Using our state of the art CCS, we will service your car and restore its pristine glory exactly the way it came out of the showroom!',
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      stage: '3. STAGE',
      title: 'Multiple Point Check',
      description:
        "Based on your service requirements, we will attend to your car's needs and recommend our own template of CCS for management.",
    },
    {
      icon: <Key className="w-8 h-8" />,
      stage: '4. STAGE',
      title: 'We Drop Anywhere',
      description:
        'Once the service is completed we would deliver your car to your residence or office according to your choice in the shortest possible time!',
    },
  ];

  return (
    <section className="bg-black py-5 px-4 sm:px-6 lg:px-8 font-['Inter']" id="how-we-work">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-white">
            How <span className="text-yellow-400 font-medium">We Work</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
        </div>

        {/* 4-Column Grid for Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {steps.map((step, index) => (
            // Individual Step Card
            <div 
              key={index} 
              className="flex flex-col items-center text-center group relative"
            >
              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-3/4 w-1/2 h-0.5 bg-gray-800 group-hover:bg-yellow-400/50 transition-colors duration-300"></div>
              )}
              
              {/* Icon Container */}
              <div className="w-20 h-20 bg-gray-900 rounded-full flex items-center justify-center mb-6 relative z-10 border-2 border-gray-800 group-hover:border-yellow-400 transition-all duration-300 group-hover:scale-110">
                <div className="text-yellow-400">
                  {step.icon}
                </div>
              </div>

              {/* Step / Stage Label */}
              <p className="text-sm font-medium tracking-widest text-yellow-400 mb-2">
                {step.stage}
              </p>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
          
        </div>

      </div>
    </section>
  );
};

export default HowWeWork;