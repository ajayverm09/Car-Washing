import { Link } from "react-router-dom";
import React from "react";

const AboutIssue = () => {
  // Data for the checklist items
  const checklistItems = [
    "Bibendum sodales augue velit cursus nunc.",
    "Magna sed consequat. leo eget.",
    "Etiam rhoncus maecenas tempus tellus.",
  ];

  return (
    // Main container with white background. Centered content.
    <section className="bg-white pt-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center">
        <div className="lg:w-2/5 ml-36 flex justify-center lg:justify-start lg:mb-0">
          <img
            // Replace this with the path to your image
            src="https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/men2.png"
            alt="Mechanic in uniform with arms crossed"
            className="w-full max-w-sm lg:max-w-none h-auto object-cover"
            // The image in the source is cut off on the bottom, adjust max-height if needed
            style={{ maxHeight: "550px", width: "300px" }}
          />
        </div>

        <div className="lg:w-3/5 lg:pl-16">
          {/* Title */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6">
            Have an issue{" "}
            <span className="text-yellow-500">with your car?</span>
          </h2>

          {/* Body Paragraph */}
          <p className="text-gray-600 mb-8 leading-relaxed">
            Donec vitae sapien ligula venenatis faucibus. Nullam quis ante.
            Etiam sit amet orci eget eros faucibus tincidunt. Sed fringilla
            mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat,
            leo eget bibendum sodales, augue velit cursus nunc.
          </p>

          {/* Checklist */}
          <ul className="space-y-3 mb-10">
            {checklistItems.map((item, index) => (
              <li key={index} className="flex items-start text-gray-600">
                {/* Yellow Checkmark Icon (using an SVG placeholder) */}
                <span className="text-yellow-500 mr-3 mt-1 flex-shrink-0">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 13.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* Hire Us Button */}
          <div className="group flex cursor-pointer w-fit rounded-4xl">
            {/* Left yellow arrow block (purely decorative) */}
            <div className="bg-white border border-yellow-500 rounded-l-3xl p-3 flex items-center justify-center transition-colors duration-300 group-hover:bg-yellow-400 group-hover:text-white group-hover:border-yellow-400">
              {/* Arrow graphic - using a white triangle for simplicity */}
              <svg
                className="w-4 h-4 text-yellow-500  group-hover:text-white transition-colors duration-300"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z" />
              </svg>
            </div>
            {/* Button text block */}
            <Link to='/contact'>
            <button className="bg-yellow-500 rounded-r-3xl text-white border border-yellow-400 font-semibold py-3 px-8 uppercase tracking-wider transition-colors duration-300 group-hover:bg-white group-hover:text-yellow-400">
              HIRE US
            </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIssue;
