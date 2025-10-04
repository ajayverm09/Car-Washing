import React, { useState, useEffect, useRef } from 'react';

// Custom CountUp component to animate numbers
const CountUp = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const numericEnd = parseInt(end.replace(/\D/g, ''), 10);
  const countRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime;
    let animationFrameId;

    const animateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * numericEnd));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      }
    };

    animationFrameId = requestAnimationFrame(animateCount);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [hasStarted, numericEnd, duration]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <span ref={countRef}>
      {count}{suffix}
    </span>
  );
};

const OurNumbersSection = () => {
  // Data for the statistical counters
  const stats = [
    { number: '50+', label: 'Trained Staffs' },
    { number: '20', label: 'Branches' },
    { number: '1500', label: 'Satisfied Clients' },
    { number: '10000', label: 'Jobs Done' },
  ];

  return (
    <section className="bg-black py-8 font-['Inter']" id="our-numbers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
          
          {/* Left Column: Title and Statistics */}
          <div className="lg:w-2/3 p-8 lg:p-16 flex flex-col justify-center">
            
            {/* Title */}
            <div className="mb-10 lg:mb-16">
              <h2 className="text-4xl sm:text-5xl font-light text-white">
                Our <span className="text-yellow-400 font-medium">Numbers</span>
              </h2>
              <div className="w-24 h-1 bg-yellow-400 mt-4"></div>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  {/* Large Number with CountUp animation */}
                  <p className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-2">
                    <CountUp end={stat.number} />+
                  </p>
                  {/* Label */}
                  <p className="text-gray-400 text-sm sm:text-base uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            
          </div>

          {/* Right Column: Image */}
          <div className="lg:w-1/3 relative min-h-[300px] sm:min-h-[400px]">
            <div className="h-full w-full">
              <img
                src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/count-image.jpg"
                alt="Car wash professional at work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default OurNumbersSection;