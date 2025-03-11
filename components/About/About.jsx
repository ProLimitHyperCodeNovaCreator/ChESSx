import Link from 'next/link';
import React from 'react';

const AboutSection = () => {
  return (
    <section id='about' className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text mb-4">About Our Society</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full"></div>
        </div>
        
        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Content */}
          <div className="space-y-8">
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 shadow-xl hover:transform hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3">Our Mission</h3>
              <p className="text-gray-300 leading-relaxed">
                The Chemical Engineering Student Society aims to foster a vibrant community where students can develop professionally, collaborate on innovative projects, and establish connections with industry leaders that will shape their careers.
              </p>
            </div>
            
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 shadow-xl hover:transform hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3">What We Do</h3>
              <p className="text-gray-300 leading-relaxed">
                We organize technical workshops, research symposiums, networking events, and mentorship programs to bridge the gap between classroom theory and real-world applications in chemical engineering.
              </p>
            </div>
            
            <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-6 shadow-xl hover:transform hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-2xl font-semibold text-yellow-400 mb-3">Our Values</h3>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold">1</span>
                  </div>
                  <span className="text-white">Innovation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold">2</span>
                  </div>
                  <span className="text-white">Excellence</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold">3</span>
                  </div>
                  <span className="text-white">Inclusivity</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold">4</span>
                  </div>
                  <span className="text-white">Sustainability</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Side: Statistics & Visual */}
          <div className="relative">
            {/* Decorative background elements */}
            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-500/10 blur-3xl rounded-full"></div>
            <div className="absolute -z-10 top-0 right-0 w-40 h-40 bg-orange-500/10 blur-3xl rounded-full"></div>
            
            {/* Main content card */}
            <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 blur-2xl rounded-full"></div>
              
              <h3 className="text-2xl font-semibold text-white mb-8">Our Impact</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">150+</div>
                  <p className="text-gray-300 mt-2">Active Members</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">10+</div>
                  <p className="text-gray-300 mt-2">Annual Events</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">10+</div>
                  <p className="text-gray-300 mt-2">Industry Partners</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 text-transparent bg-clip-text">77%</div>
                  <p className="text-gray-300 mt-2">Placement Rate</p>
                </div>
              </div>
              
              <div className="mt-10 p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="text-lg font-medium text-yellow-400 mb-3">Join Our Community</h4>
                <p className="text-gray-300 text-sm mb-4">
                  Membership is open to all chemical engineering students. Join us to expand your network and enhance your professional development.
                </p>
                <Link href={"https://www.linkedin.com/company/chemical-engineering-students-society-chessx-iit-patna/"} target='_blank' className="w-full py-2 px-5 bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-semibold rounded-lg shadow-lg hover:shadow-orange-500/20 transition duration-300 transform hover:-translate-y-1">
                Connect
                </Link>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom testimonial */}
        <div className="mt-20 backdrop-blur-lg bg-white/5 border border-white/10 rounded-xl p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex-shrink-0 flex items-center justify-center shadow-lg">
              <span className="text-black text-2xl font-bold">A</span>
            </div>
            <div>
              <p className="text-gray-300 italic leading-relaxed">
                "The Chemical Engineering Student Society played a pivotal role in my professional development. Through their industry connections and technical workshops, I secured an internship that eventually led to my dream job at a leading sustainable energy company."
              </p>
              <div className="mt-4">
                <p className="text-yellow-400 font-semibold">Sanchay </p>
                <p className="text-gray-400 text-sm">Class of 2026, Chemical Engineer at Dr. Reddy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;