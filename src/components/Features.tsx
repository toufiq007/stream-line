import React from 'react';

interface Feature {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const Features: React.FC = () => {
  const features: Feature[] = [
    {
      icon: 'bi-lightning-charge-fill',
      title: 'Lightning Fast Performance',
      description: 'Experience blazing-fast load times and seamless interactions with our optimized infrastructure.',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: 'bi-shield-check-fill',
      title: 'Enterprise Security',
      description: 'Bank-level security with end-to-end encryption, ensuring your data is always protected.',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: 'bi-graph-up-arrow',
      title: 'Advanced Analytics',
      description: 'Gain deep insights with powerful analytics and reporting tools to drive data-driven decisions.',
      color: 'from-secondary-500 to-secondary-600'
    },
    {
      icon: 'bi-people-fill',
      title: 'Team Collaboration',
      description: 'Seamlessly collaborate with your team in real-time with our intuitive collaboration features.',
      color: 'from-primary-600 to-accent-500'
    }
  ];

  return (
    <section id="features" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-secondary-900 mb-4">
            Powerful Features for
            <span className="block bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Modern Businesses
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to streamline operations, boost productivity, and scale your business efficiently.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in border border-secondary-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-secondary-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-secondary-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 transition-all duration-200 shadow-xl">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
