import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-20 sm:pt-24 pb-16 sm:pb-20 bg-gradient-to-br from-primary-50 via-white to-accent-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-secondary-900 leading-tight mb-6">
              Streamline Your
              <span className="block bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Business Operations
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-secondary-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Transform your workflow with our powerful SaaS platform. Automate tasks, boost productivity, and scale your business with confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 transition-all duration-200 shadow-xl">
                Start Free Trial
              </button>
              <button className="border-2 border-secondary-300 text-secondary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-primary-500 hover:text-primary-600 transition-all duration-200 flex items-center justify-center gap-2">
                <i className="bi bi-play-circle"></i>
                Watch Demo
              </button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-secondary-500">
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-primary-500"></i>
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <i className="bi bi-check-circle-fill text-primary-500"></i>
                14-day free trial
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Business Dashboard" 
                className="rounded-2xl shadow-2xl w-full h-auto"
                crossOrigin="anonymous"
              />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl flex items-center justify-center shadow-xl animate-float">
                <i className="bi bi-graph-up-arrow text-white text-2xl"></i>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow-xl animate-float" style={{ animationDelay: '1s' }}>
                <i className="bi bi-lightning-charge-fill text-white text-xl"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
