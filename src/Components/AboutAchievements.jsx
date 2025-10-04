import React from 'react';
import { Car, Clock, Trophy, ThumbsUp } from 'lucide-react';

const AchievementsSection = () => {
  const metrics = [
    {
      number: '1,235',
      label: 'Projects Completed',
      icon: Car,
      position: 'top-left',
    },
    {
      number: '186',
      label: 'Hrs of Work / Month',
      icon: Clock,
      position: 'top-right',
    },
    {
      number: '100',
      label: 'Awards Won',
      icon: Trophy,
      position: 'bottom-left',
    },
    {
      number: '8,000',
      label: 'Satisfied Clients',
      icon: ThumbsUp,
      position: 'bottom-right',
    },
  ];

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Title and Subtitle */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            What We have <span className="text-yellow-500">Achieved</span>
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Satisfied customers across the country...
          </p>
        </div>

        {/* Main 3-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          
          {/* Left Column - Two Stats */}
          <div className="space-y-12">
            <MetricBlock data={metrics[0]} />
            <MetricBlock data={metrics[2]} />
          </div>

          {/* Center Column - Image */}
          <div className="relative w-full max-w-4xl mx-auto">
            <img
              src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/about-us-img-2.jpg"
              alt="Global logistics graphic showing car wash reach"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Right Column - Two Stats */}
          <div className="space-y-12">
            <MetricBlock data={metrics[1]} />
            <MetricBlock data={metrics[3]} />
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable component for the metric blocks
const MetricBlock = ({ data }) => {
  const IconComponent = data.icon;
  return (
    <div className="flex flex-col items-center justify-center p-6 transition-shadow duration-300">
      {/* Icon (Yellow) */}
      <div className="w-20 h-20 rounded-full flex items-center justify-center mb-4">
        <IconComponent size={40} className="text-yellow-500" />
      </div>
      
      {/* Number */}
      <p className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">
        {data.number}
      </p>
      
      {/* Label */}
      <p className="text-lg md:text-xl text-gray-600 font-medium">
        {data.label}
      </p>
    </div>
  );
};

export default AchievementsSection;