import React, { useState } from 'react';

const PricingSection = () => {
  // State for active vehicle type
  const [activeVehicle, setActiveVehicle] = useState('Medium Car');
  
  // Static vehicle types for the left sidebar
  const vehicleTypes = [
    { name: 'Medium Car', active: true },
    { name: 'Compact SUV', active: false },
    { name: 'Mini Van', active: false },
    { name: 'Pickup Truck', active: false },
  ];

  // Pricing data for each vehicle type
  const pricingData = {
    'Medium Car': [
      {
        name: 'Carwash',
        price: '$79.99',
        features: [
          'Prewash',
          'AC Checkups',
          'Waxing',
          'Manual Cleaning',
          'Interiors Vacuum',
          'Lubrication',
        ],
        isPopular: false,
      },
      {
        name: 'Express Wash',
        price: '$99.99',
        features: [
          'Car Exteriors',
          'Car Interiors',
          'Car underbody',
          'Wheel alignment',
          'Brakes',
          'Steering',
        ],
        isPopular: true,
      },
      {
        name: 'Total Care',
        price: '$109.99',
        features: [
          'Paint Protection Film',
          'Car mats',
          'Glass polishing',
          'Dashboard Cleaning',
          'AC vent cleaning',
          'Interior vacuuming',
        ],
        isPopular: false,
      },
    ],
    'Compact SUV': [
      {
        name: 'Carwash',
        price: '$89.99',
        features: [
          'Prewash',
          'AC Checkups',
          'Waxing',
          'Manual Cleaning',
          'Interiors Vacuum',
          'Lubrication',
        ],
        isPopular: false,
      },
      {
        name: 'Express Wash',
        price: '$119.99',
        features: [
          'Car Exteriors',
          'Car Interiors',
          'Car underbody',
          'Wheel alignment',
          'Brakes',
          'Steering',
        ],
        isPopular: true,
      },
      {
        name: 'Total Care',
        price: '$129.99',
        features: [
          'Paint Protection Film',
          'Car mats',
          'Glass polishing',
          'Dashboard Cleaning',
          'AC vent cleaning',
          'Interior vacuuming',
        ],
        isPopular: false,
      },
    ],
    'Mini Van': [
      {
        name: 'Carwash',
        price: '$99.99',
        features: [
          'Prewash',
          'AC Checkups',
          'Waxing',
          'Manual Cleaning',
          'Interiors Vacuum',
          'Lubrication',
        ],
        isPopular: false,
      },
      {
        name: 'Express Wash',
        price: '$139.99',
        features: [
          'Car Exteriors',
          'Car Interiors',
          'Car underbody',
          'Wheel alignment',
          'Brakes',
          'Steering',
        ],
        isPopular: true,
      },
      {
        name: 'Total Care',
        price: '$149.99',
        features: [
          'Paint Protection Film',
          'Car mats',
          'Glass polishing',
          'Dashboard Cleaning',
          'AC vent cleaning',
          'Interior vacuuming',
        ],
        isPopular: false,
      },
    ],
    'Pickup Truck': [
      {
        name: 'Carwash',
        price: '$109.99',
        features: [
          'Prewash',
          'AC Checkups',
          'Waxing',
          'Manual Cleaning',
          'Interiors Vacuum',
          'Lubrication',
        ],
        isPopular: false,
      },
      {
        name: 'Express Wash',
        price: '$159.99',
        features: [
          'Car Exteriors',
          'Car Interiors',
          'Car underbody',
          'Wheel alignment',
          'Brakes',
          'Steering',
        ],
        isPopular: true,
      },
      {
        name: 'Total Care',
        price: '$169.99',
        features: [
          'Paint Protection Film',
          'Car mats',
          'Glass polishing',
          'Dashboard Cleaning',
          'AC vent cleaning',
          'Interior vacuuming',
        ],
        isPopular: false,
      },
    ],
  };

  // Get pricing plans based on active vehicle
  const pricingPlans = pricingData[activeVehicle];

  // Handle vehicle type change
  const handleVehicleChange = (vehicleName) => {
    setActiveVehicle(vehicleName);
  };

  return (
    <section className="bg-black py-12 sm:py-16 md:py-20 font-['Inter']" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="mb-10 sm:mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white mb-4">
            Our <span className="text-yellow-400 font-medium">Pricing</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Choose the perfect service package for your vehicle. All plans include our premium quality service.
          </p>
          <div className="w-16 sm:w-24 h-1 bg-yellow-400 mx-auto mt-4 sm:mt-6"></div>
        </div>

        {/* Main Content Area: Sidebar + Pricing Tables */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          
          {/* Left Sidebar: Vehicle Type Navigation */}
          <div className="lg:w-1/4 mb-6 lg:mb-0">
            <div className="bg-gray-900 rounded-xl p-4 sm:p-6 shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6">Vehicle Type</h3>
              <nav className="space-y-3 sm:space-y-4">
                {vehicleTypes.map((type, index) => (
                  <div 
                    key={index} 
                    className={`
                      py-2 sm:py-3 px-3 sm:px-4 rounded-lg cursor-pointer transition-all duration-300
                      flex justify-between items-center text-base sm:text-lg
                      ${activeVehicle === type.name 
                        ? 'bg-yellow-400/10 text-yellow-400 font-medium border-l-4 border-yellow-400' 
                        : 'text-gray-400 hover:text-white hover:bg-gray-800'
                      }
                    `}
                    onClick={() => handleVehicleChange(type.name)}
                  >
                    <span>{type.name}</span>
                    {/* Active indicator */}
                    {activeVehicle === type.name && (
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>

          {/* Right Content: Pricing Cards */}
          <div className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index} 
                className={`
                  bg-gray-900 rounded-xl p-0 shadow-lg overflow-hidden transition-all duration-300 group
                  ${plan.isPopular 
                    ? 'border-2 border-yellow-400 transform scale-105' 
                    : 'border border-gray-800 hover:border-2 hover:border-yellow-400 hover:transform hover:scale-105'
                  }
                `}
              >
                
                {/* "Best Value" Ribbon/Label for the popular plan */}
                {plan.isPopular && (
                  <div className="relative w-full">
                    <div className="absolute top-3 sm:top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black text-xs sm:text-sm font-bold px-3 sm:px-4 py-1 rounded-full">
                      Best Value
                    </div>
                  </div>
                )}

                {/* Card Header (Name and Price) */}
                <div className={`pt-8 sm:pt-10 pb-4 sm:pb-6 text-center ${plan.isPopular ? 'mt-0' : 'mt-3 sm:mt-4'}`}>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className={`text-2xl sm:text-3xl font-bold ${plan.isPopular ? 'text-yellow-400' : 'text-white'}`}>{plan.price}</p>
                </div>
                
                {/* Feature List */}
                <ul className="text-center">
                  {plan.features.map((feature, fIndex) => (
                    <li 
                      key={fIndex} 
                      className="py-2 sm:py-3 text-gray-400 border-t border-gray-800 text-sm hover:text-gray-300 transition-colors duration-300"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Footer (Button) */}
                <div className="p-4 sm:p-6 text-center">
                  {plan.isPopular ? (
                    // Popular button (Outlined with Yellow Border)
                    <button className="w-full py-2 sm:py-3 border border-yellow-400 text-yellow-400 font-semibold uppercase text-sm sm:text-base group-hover:bg-yellow-400 group-hover:text-black transition-colors duration-300">
                      Enquire
                    </button>
                  ) : (
                    // Standard button that changes on hover
                    <button className="w-full py-2 sm:py-3 bg-yellow-400 text-black font-semibold uppercase text-sm sm:text-base group-hover:bg-transparent group-hover:text-yellow-400 group-hover:border group-hover:border-yellow-400 transition-colors duration-300">
                      Enquire
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;