import { ArrowRight, Code, Zap, Shield } from 'lucide-react';
var logo = "src/assets/Vortex Web Solutions logo design.png";

import { useEffect, useState } from "react";

export function Hero() {

const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Intro Animation Section - Only show on first visit */}
      {showIntro && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B1D3A]">
      <svg
        width="400"
        height="400"
        viewBox="0 0 200 200"
        className="animate-fade-in"
      >
        {/* Outer Circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="#F5F7FA"
          strokeWidth="2"
          fill="none"
          className="draw"
        />

        {/* Square */}
        <rect
          x="50"
          y="50"
          width="100"
          height="100"
          stroke="#6C4BFF"
          strokeWidth="2"
          fill="none"
          className="draw delay-1"
        />

        {/* Diagonal Lines */}
        <line
          x1="50"
          y1="50"
          x2="150"
          y2="150"
          stroke="#FF4D2D"
          strokeWidth="2"
          className="draw delay-2"
        />
        <line
          x1="150"
          y1="50"
          x2="50"
          y2="150"
          stroke="#FF7A3D"
          strokeWidth="2"
          className="draw delay-3"
        />

        {/* V Text */}
        <text
          x="100"
          y="115"
          textAnchor="middle"
          fontSize="48"
          fill="#F5F7FA"
          className="fade delay-4"
        >
          V
        </text>
      </svg>
    </div>
      )}
        
      {/* Full Screen Logo Section - Always visible */}
      <section className="h-screen w-full relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
        
        {/* Bottom Text */}
        <div className="absolute bottom-12 left-0 right-0 z-10 px-4">
          <p className="text-white text-2xl lg:text-4xl text-center font-light drop-shadow-lg">
            Transforming Ideas into Digital Reality
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section id="home" className="py-20 px-4 lg:px-8 bg-gradient-to-br from-lightblue via-lightgray to-[#FF4D2D]">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm">
                Welcome to Vortex Web Solutions
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transforming Ideas into{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Digital Reality
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                We craft innovative software solutions that drive business growth. 
                From web applications to mobile apps, we deliver excellence in every project.
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Code className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Clean Code</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Zap className="w-5 h-5 text-purple-600" />
                  </div>
                  <span className="text-gray-700">Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">Secure Solutions</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-gray-900">5+</div>
                  <div className="text-gray-600 text-sm">Projects Delivered</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">5+</div>
                  <div className="text-gray-600 text-sm">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">8+</div>
                  <div className="text-gray-600 text-sm">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1759884247387-a5d791ffb2bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzc0MjEzNjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Software Development Team"
                  className="w-full h-auto"
                />
                {/* Floating Card */}
                <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">100% Success Rate</div>
                      <div className="text-sm text-gray-600">On-time project delivery</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}