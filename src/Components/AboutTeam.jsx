import React from 'react';
import { Twitter, Linkedin, Facebook, Mail } from 'lucide-react';

const TeamExpertsSection = () => {
  const teamMembers = [
    {
      name: 'WILLARD HALL',
      title: 'Marketing Executive',
      image: 'https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/team1-1.jpg', 
      social: {
        twitter: '#',
        linkedin: '#',
        facebook: '#',
      },
    },
    {
      name: 'NINA FULLER',
      title: 'Front Office',
      image: 'https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/team3-1.jpg', 
      social: {
        twitter: '#',
        linkedin: '#',
        facebook: '#',
      },
    },
    {
      name: 'ANTONIO ORTIZ',
      title: 'Service Engineer',
      image: 'https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/team2-1.jpg', 
      social: {
        twitter: '#',
        linkedin: '#',
        facebook: '#',
      },
    },
    {
      name: 'LUZ RODGERS',
      title: 'Customer Care',
      image: 'https://dtcarwash.wpengine.com/wp-content/uploads/2017/05/team4-1.jpg', 
      social: {
        twitter: '#',
        linkedin: '#',
        facebook: '#',
      },
    },
  ];

  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Title and Subtitle */}
        <div className="mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Meet Our <span className="text-yellow-500">Experts</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto my-4"></div>
          <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
            Our dedicated team of professionals is committed to delivering exceptional service and expertise.
          </p>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden bg-white rounded-xl shadow-lg transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[3/4] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x600/f0f0f0/333333?text=Team+Member" }}
                />

                {/* Social Overlay (hidden on mobile) */}
                <div 
                  className="absolute inset-0 bg-black/50 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 hidden md:flex"
                >
                  <div className="flex space-x-4">
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer"
                       className="text-white transition-colors duration-300 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-yellow-500 hover:text-black"
                       aria-label={`Twitter profile of ${member.name}`}
                    >
                      <Twitter size={20} />
                    </a>
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                       className="text-white transition-colors duration-300 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-yellow-500 hover:text-black"
                       aria-label={`LinkedIn profile of ${member.name}`}
                    >
                      <Linkedin size={20} />
                    </a>
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer"
                       className="text-white transition-colors duration-300 p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-yellow-500 hover:text-black"
                       aria-label={`Facebook profile of ${member.name}`}
                    >
                      <Facebook size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Name and Title Footer */}
              <div className="bg-white p-5 border-t border-gray-100 z-20 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-gray-900 truncate">{member.name}</h3>
                <p className="text-sm text-yellow-600 font-medium uppercase tracking-wider mt-1">{member.title}</p>
                
                {/* Social Links (visible on mobile) */}
                <div className="flex justify-center space-x-4 mt-4 md:hidden">
                  <a href={member.social.twitter} target="_blank" rel="noopener noreferrer"
                     className="text-gray-500 hover:text-yellow-500 transition-colors duration-300 p-2 rounded-full hover:bg-gray-100"
                     aria-label={`Twitter profile of ${member.name}`}
                  >
                    <Twitter size={18} />
                  </a>
                  <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                     className="text-gray-500 hover:text-yellow-500 transition-colors duration-300 p-2 rounded-full hover:bg-gray-100"
                     aria-label={`LinkedIn profile of ${member.name}`}
                  >
                    <Linkedin size={18} />
                  </a>
                  <a href={member.social.facebook} target="_blank" rel="noopener noreferrer"
                     className="text-gray-500 hover:text-yellow-500 transition-colors duration-300 p-2 rounded-full hover:bg-gray-100"
                     aria-label={`Facebook profile of ${member.name}`}
                  >
                    <Facebook size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamExpertsSection;