import React from "react";
import { User, Shield, Award, Droplet, Star, Compass } from "lucide-react";

const features = [
  {
    icon: <User size={48} className="mx-auto" />,
    title: "Expert Technicians",
    desc: "Our certified professionals have years of experience in automotive care, ensuring your vehicle receives the highest quality service.",
  },
  {
    icon: <Shield size={48} className="mx-auto" />,
    title: "Premium Protection",
    desc: "We use advanced coatings and sealants that protect your vehicle's finish from environmental elements.",
  },
  {
    icon: <Award size={48} className="mx-auto" />,
    title: "Quality Guaranteed",
    desc: "Every service is backed by our satisfaction guarantee. If you're not happy, we'll make it right.",
  },
  {
    icon: <Droplet size={48} className="mx-auto" />,
    title: "Eco-Friendly Products",
    desc: "We use biodegradable cleaning solutions and water-saving techniques that deliver exceptional results.",
  },
  {
    icon: <Star size={48} className="mx-auto" />,
    title: "Attention to Detail",
    desc: "Our meticulous approach ensures every inch of your vehicle is thoroughly cleaned and restored.",
  },
  {
    icon: <Compass size={48} className="mx-auto" />,
    title: "Convenient Service",
    desc: "With flexible scheduling and quick turnaround times, we make car care fit your busy lifestyle.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-black py-10 md:py-28 font-['Inter'] relative overflow-hidden" id="features">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4 px-4 py-1 bg-yellow-400/10 rounded-full">
            <span className="text-yellow-400 text-sm font-medium uppercase tracking-wider">Our Advantages</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Why <span className="text-yellow-400">Choose Us</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We deliver exceptional car care with cutting-edge technology and unmatched expertise.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-800 rounded-2xl p-8 transition-all duration-500 hover:border-yellow-400/50 hover:shadow-xl hover:shadow-yellow-400/10 cursor-pointer group relative overflow-hidden"
            >
              {/* Background glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/5 group-hover:to-yellow-400/10 transition-all duration-500"></div>
              
              {/* Icon Container */}
              <div className="flex justify-center mb-6 relative z-10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-yellow-400/10 to-yellow-400/20 flex items-center justify-center transition-all duration-500 group-hover:from-yellow-400/20 group-hover:to-yellow-400/30 group-hover:scale-110 group-hover:rotate-3">
                  <div className="text-yellow-400 transition-colors duration-300 group-hover:text-yellow-300">
                    {item.icon}
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3 text-white transition-colors duration-300 group-hover:text-yellow-400 text-center relative z-10">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300 text-center relative z-10">
                {item.desc}
              </p>

              {/* Decorative Element */}
              <div className="mt-6 flex justify-center relative z-10">
                <div className="w-16 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50 group-hover:w-24 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;