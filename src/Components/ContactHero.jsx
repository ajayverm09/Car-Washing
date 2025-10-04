import React from "react";
import { Mail, User, MessageSquare, Facebook, Send, Globe } from "lucide-react";

const ContactPage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover"
            src="https://images.pexels.com/photos/10446282/pexels-photo-10446282.jpeg"
            alt="Car wash background"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              <span className="block">Get in Touch</span>
              <span className="block text-yellow-500 mt-2">With Our Team</span>
            </h1>
            <p className="mt-6 max-w-lg mx-auto text-xl text-gray-300">
              Have questions about our services? We're here to help and provide
              the best car care experience.
            </p>
            <div className="mt-10 flex justify-center">
              <a
                href="#contact-form"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-black bg-yellow-500 hover:bg-yellow-400 transition duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div
        id="contact-form"
        className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col lg:flex-row lg:space-x-12">
          {/* Left Side: Contact Info */}
          <div className="lg:w-1/2 mb-10 lg:mb-0">
            <h1 className="text-4xl font-semibold mb-6 text-gray-900">
              Contact <span className="text-yellow-500">Us</span>
            </h1>

            <p className="text-sm leading-relaxed text-gray-600 mb-8">
              For all your needs of car wash, deep cleaning, steering wheel
              alignment, exterior and interior cleaning, paint protection film,
              wax polishing, car underbody, brakes and car detailing the only
              name you have to remember is Car Wash.
            </p>

            <h2 className="text-base font-bold text-gray-900 mb-4">
              Social Network:
            </h2>

            {/* Social Links (diamond shape with hover text-white) */}
            <div className="flex space-x-4">
              <div className="group w-8 h-8 border border-gray-900 flex items-center justify-center transform rotate-45 cursor-pointer hover:bg-yellow-500 transition duration-300">
                <Globe className="w-4 h-4 text-gray-900 transform -rotate-45 group-hover:text-white" />
              </div>
              <div className="group w-8 h-8 border border-gray-900 flex items-center justify-center transform rotate-45 cursor-pointer hover:bg-yellow-500 transition duration-300">
                <Send className="w-4 h-4 text-gray-900 transform -rotate-45 group-hover:text-white" />
              </div>
              <div className="group w-8 h-8 border border-gray-900 flex items-center justify-center transform rotate-45 cursor-pointer hover:bg-yellow-500 transition duration-300">
                <Facebook className="w-4 h-4 text-gray-900 transform -rotate-45 group-hover:text-white" />
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:w-1/2">
            <form className="space-y-6">
              {/* Name and E-mail in a row */}
              <div className="flex flex-col sm:flex-row sm:space-x-8">
                {/* Name Input */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <User className="w-5 h-5 text-gray-700" />
                    <label
                      htmlFor="name"
                      className="text-sm font-medium text-gray-900"
                    >
                      Name
                    </label>
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full border-b border-gray-300 focus:border-yellow-500 focus:ring-0 p-1 bg-white outline-none transition duration-150"
                    aria-label="Your Name"
                  />
                </div>

                {/* E-mail Input */}
                <div className="flex-1 mt-6 sm:mt-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <Mail className="w-5 h-5 text-gray-700" />
                    <label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-900"
                    >
                      E-mail
                    </label>
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full border-b border-gray-300 focus:border-yellow-500 focus:ring-0 p-1 bg-white outline-none transition duration-150"
                    aria-label="Your E-mail"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div className="pt-2">
                <div className="flex items-center space-x-2 mb-1">
                  <MessageSquare className="w-5 h-5 text-gray-700" />
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-900"
                  >
                    Message
                  </label>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows="1"
                  className="w-full border-b border-gray-300 focus:border-yellow-500 focus:ring-0 p-1 bg-white resize-none outline-none transition duration-150"
                  aria-label="Your Message"
                />
              </div>

              {/* Send Message Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="bg-black text-white font-bold py-3 px-8 uppercase text-sm tracking-widest hover:bg-yellow-500 transition duration-300 focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-50"
                >
                  SEND MESSAGE
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
