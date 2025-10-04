import React from 'react';

const CarGleamingSection = () => {
  return (
    // Main container uses flex layout for the two columns, with a dark background
    <section className="bg-[#1E2327] text-white flex flex-col lg:flex-row min-h-[500px]">
      
      {/* Left Column: Image */}
      <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-full">
        <img
          src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/about1.jpg"
          alt="Technician polishing a black car with a buffer"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Right Column: Text Content and Features */}
      <div className="lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
        
        {/* Main Title */}
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          <span className='text-yellow-500 mr-3'>Bring back</span>
          your car gleaming like new!
        </h2>
        
        {/* Short Subtitle */}
        <p className="text-yellow-500 mb-6 font-light">
          Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt
        </p>
        
        {/* Horizontal Separator */}
        <div className="w-12 h-0.5 bg-white mb-6"></div>
        
        {/* Body Paragraph */}
        <p className="text-white mb-12 leading-relaxed">
          Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper
          libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus
          pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae
          sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus
          tincidunt. Sed fringilla mauris sit amet nibh.
        </p>
        
        {/* Feature Blocks */}
        <div className="flex flex-col sm:flex-row gap-8">
          
          {/* Feature 1 */}
          <div className="sm:w-1/2 flex gap-4">
            {/* Icon by Link */}
            <img
              src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/icon1-3.png"
              alt="Worker icon"
              className="w-20 h-20 flex-shrink-0"
            />
            <div>
              <h3 className="text-lg text-yellow-500 font-bold mb-1">We bring smile in your face...</h3>
              <p className="text-sm">
                Etiam sit amet orci eget eros faucibus tincidunt.
              </p>
            </div>
          </div>
          
          {/* Feature 2 */}
          <div className="sm:w-1/2 flex gap-4">
            {/* Icon by Link */}
            <img
              src="https://dtcarwash.wpengine.com/wp-content/uploads/2018/02/4.png"
              alt="Mobile App icon"
              className="w-20 h-20 flex-shrink-0"
            />
            <div>
              <h3 className="text-lg font-bold text-yellow-500 mb-1">Get in touch with our App</h3>
              <p className="text-sm text-white">
                Faucibus tincidunt etiam sit amet orci eget eros.
              </p>
            </div>
          </div>
          
        </div>
        
      </div>
    </section>
  );
};

export default CarGleamingSection;
