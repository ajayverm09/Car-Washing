import React from "react";
import { HelpCircle, PenTool, Smartphone, Clipboard } from "lucide-react"; // Assuming lucide-react for icons

const QuestionSection = () => {
  return (
    <>
      {/* Top Section: Ask a Question */}
      <div className="bg-gray-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start justify-between">
          {/* Left Content */}
          <div className="lg:w-2/3 mb-10 lg:mb-0 lg:pr-12 text-center lg:text-left">
            <h2 className="text-5xl font-semibold mb-6">
              Ask a <span className="text-yellow-500">Question ?</span>
            </h2>
            <p className="text-xl font-light mb-4 text-gray-300">
              What is the most important thing for your car?
            </p>
            <p className="text-sm leading-relaxed text-gray-400">
              At Car Wash, using the steam vapor to the surface of the car we
              remove the dirt and grime. Then we remove the remaining part using
              microfiber, foam, and shampoo.
            </p>
          </div>

          {/* Right Buttons */}
          <div className="lg:w-1/3 flex flex-col items-center lg:items-end space-y-4">
            {/* Got a Question button with icon */}
            <button className="group flex items-center bg-white text-gray-800 py-3 px-6 border border-gray-800 hover:border-white rounded-md shadow-lg transition duration-300 hover:bg-gray-800 hover:text-white">
              <span className="font-semibold text-lg mr-4">GOT A QUESTION</span>
              <HelpCircle className="w-7 h-7 text-gray-800 group-hover:text-white" />
            </button>
            {/* Ask Expert Now button */}
            <a href="tel:1234567890" className="bg-orange-600 cursor-pointer text-white font-bold py-3 px-6 rounded-md shadow-lg transition duration-300 border border-orange-600 hover:text-orange-600 hover:bg-white w-full lg:w-auto">
              ASK EXPERT NOW
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section: Service Boxes */}
      <div className="bg-gray-100 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Box 1: Get an Instant Quote */}
          <div className="group flex items-center bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="bg-yellow-500 p-6 rounded-l-lg h-full flex items-center justify-center">
              <PenTool className="w-8 h-8 text-white" />
            </div>
            <div className="flex-grow p-6 group-hover:bg-[#ffc803] transition duration-300">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-white">GET AN</h3>
              <p className="text-xl font-extrabold text-gray-900 group-hover:text-white">
                INSTANT QUOTE
              </p>
            </div>
          </div>

          {/* Box 2: Online Billing & Payments */}
          <div className="group flex items-center bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="bg-yellow-500 p-6 rounded-l-lg h-full flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <div className="flex-grow p-6 group-hover:bg-[#ffc803] transition duration-300">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-white">
                ONLINE BILLING &
              </h3>
              <p className="text-xl font-extrabold text-gray-900 group-hover:text-white">PAYMENTS</p>
            </div>
          </div>

          {/* Box 3: File an Insurance Claim */}
          <div className="group flex items-center bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
            <div className="bg-yellow-500 p-6 rounded-l-lg h-full flex items-center justify-center">
              <Clipboard className="w-8 h-8 text-white" />
            </div>
            <div className="flex-grow p-6 group-hover:bg-[#ffc803] transition duration-300">
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-white">
                FILE AN
              </h3>
              <p className="text-xl font-extrabold text-gray-900 group-hover:text-white">
                INSURANCE CLAIM
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuestionSection;
