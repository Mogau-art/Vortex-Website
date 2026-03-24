import { ArrowRight, Code, Zap, Shield } from 'lucide-react';
var logo = "src/assets/Vortex Web Solutions logo design.png";
export function Hero() {
  return (
    <>
      {/* Full Screen Logo Section */}
      <section className="h-screen w-full relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
        {/* Background Image - Full Screen */}
        <img 
          src={logo} 
          alt="Vortex Web Solutions" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40"></div>
        
        {/* Bottom Text */}
        <div className="absolute bottom-12 left-0 right-0 z-10 px-4">
          <p className="text-white text-2xl lg:text-4xl text-center font-light drop-shadow-lg">
            Transforming Ideas into Digital Reality
          </p>
        </div>
        
       {/* Scroll Indicator 
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce z-10">
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </div>*/}
      </section>

      {/* Content Section */}
      <section id="home" className="py-20 px-4 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-purple-50">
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

              {/* CTA Buttons 
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-600/30"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#portfolio"
                  className="bg-white text-gray-700 px-8 py-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
                >
                  View Our Work
                </a>
              </div>*/}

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