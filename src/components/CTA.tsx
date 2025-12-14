import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-accent-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Ready to Transform Your
            <span className="block text-accent-300">
              Business Operations?
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands of businesses already using StreamLine to automate workflows, boost productivity, and scale efficiently.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transform hover:scale-105 transition-all duration-200 shadow-xl">
              Start Your Free Trial
            </button>
            <button className="border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:border-white hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2">
              <i className="bi bi-calendar-check"></i>
              Schedule Demo
            </button>
          </div>

          <div className="flex items-center justify-center gap-8 text-primary-200">
            <div className="flex items-center gap-2">
              <i className="bi bi-check-circle-fill text-accent-300"></i>
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <i className="bi bi-check-circle-fill text-accent-300"></i>
              No setup fees
            </div>
            <div className="flex items-center gap-2">
              <i className="bi bi-check-circle-fill text-accent-300"></i>
              Cancel anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
