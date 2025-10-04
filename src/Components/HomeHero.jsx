import React from "react";
import { ArrowRight, Phone } from "lucide-react";

const HeroSection = () => {
  const accentColor = "text-yellow-400";

  // Real car wash image URL
  const heroImageUrl =
    "https://dtcarwash.wpengine.com/wp-content/uploads/revslider/car-wash/slider1-1.jpg";

  return (
    <header
      className="relative h-[60vh] min-h-[300px] md:h-[80vh] md:min-h-[500px] flex items-center justify-center text-center font-['Inter'] overflow-hidden"
      style={{
        backgroundImage: `url(${heroImageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay with subtle effect to match the image */}
      <div className="absolute inset-0 backdrop-brightness-50 flex items-center justify-center">
        <div className="relative z-10 p-4 md:p-6 lg:p-10 space-y-4 md:space-y-6 max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light tracking-wide">
            Give your Car
            <span
              className={`block font-extrabold mt-1 md:mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl ${accentColor}`}
            >
              The Best Treat
            </span>
          </h1>

          {/* Phone Number Call to Action */}
          <div className="flex items-center justify-center">
            <a
              href="tel:1123313354"
              className="flex items-center space-x-2 md:space-x-3 text-white text-lg md:text-xl lg:text-2xl xl:text-3xl font-medium tracking-wider border-b-2 border-white/50 hover:border-yellow-400 transition-colors duration-300 pb-1"
            >
              <Phone className="w-5 h-5 md:w-6 md:h-6" />
              <span>112 331 3354</span>
            </a>
          </div>

          {/* Drive In Link with Group Hover Effect */}
          <div className="pt-2">
            <a
              href="#drivein"
              className="group inline-flex items-center space-x-2 text-white text-lg md:text-xl lg:text-2xl font-semibold transition-colors duration-300"
            >
              <span className="group-hover:text-yellow-400 transition-colors duration-300">
                Drive in
              </span>
              <div className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-yellow-400 group-hover:bg-yellow-400 transition-colors duration-300">
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 group-hover:text-black transition-colors duration-300" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;