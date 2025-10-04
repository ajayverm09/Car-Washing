import React from "react";

const LogoSlider = () => {
  const logos = [
    {
      name: "Blacksmith",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner1.png",
    },
    {
      name: "Chicago Shoemaker",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner2.png",
    },
    {
      name: "Joshua Miller Photography",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner3.png",
    },
    {
      name: "Sawmill",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner4.png",
    },
    {
      name: "Blacksmith 2",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner7.png",
    },
    {
      name: "abc",
      src: "https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/partner8.png",
    },
  ];

  return (
    <div className="bg-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-around items-center gap-y-8 gap-x-6">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center w-32 sm:w-40 h-16 sm:h-20 opacity-90 hover:opacity-100 transition-opacity duration-300"
            >
              <img
                src={logo.src}
                alt={`${logo.name} Logo`}
                className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 contrast-200"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoSlider;
