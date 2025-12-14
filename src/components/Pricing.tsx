import React from 'react';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
  buttonStyle: string;
}

const Pricing: React.FC = () => {
  const plans: PricingPlan[] = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small teams getting started',
      features: [
        'Up to 5 team members',
        'Basic automation tools',
        '10GB storage',
        'Email support',
        'Basic analytics'
      ],
      isPopular: false,
      buttonText: 'Start Free Trial',
      buttonStyle: 'border-2 border-secondary-300 text-secondary-700 hover:border-primary-500 hover:text-primary-600'
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'Ideal for growing businesses',
      features: [
        'Up to 25 team members',
        'Advanced automation',
        '100GB storage',
        'Priority support',
        'Advanced analytics',
        'Custom integrations',
        'API access'
      ],
      isPopular: true,
      buttonText: 'Get Started',
      buttonStyle: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 shadow-xl'
    },
    {
      name: 'Enterprise',
      price: '$199',
      period: '/month',
      description: 'For large organizations with complex needs',
      features: [
        'Unlimited team members',
        'Enterprise automation',
        'Unlimited storage',
        '24/7 phone support',
        'Custom analytics',
        'White-label options',
        'Dedicated account manager',
        'SLA guarantee'
      ],
      isPopular: false,
      buttonText: 'Contact Sales',
      buttonStyle: 'border-2 border-secondary-300 text-secondary-700 hover:border-primary-500 hover:text-primary-600'
    }
  ];

  return (
    <section id="pricing" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-secondary-900 mb-4">
            Simple, Transparent
            <span className="block bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your business. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-scale-in border ${
                plan.isPopular 
                  ? 'border-primary-200 ring-4 ring-primary-100' 
                  : 'border-secondary-100'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-heading font-bold text-secondary-900 mb-2">
                  {plan.name}
                </h3>
                <p className="text-secondary-600 mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl sm:text-5xl font-bold text-secondary-900">
                    {plan.price}
                  </span>
                  <span className="text-secondary-600 ml-2">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <i className="bi bi-check-circle-fill text-primary-500 mr-3"></i>
                    <span className="text-secondary-700">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button className={`w-full px-6 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 ${plan.buttonStyle}`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12 animate-fade-in">
          <p className="text-secondary-600 mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-secondary-500">
            <div className="flex items-center gap-2">
              <i className="bi bi-shield-check text-primary-500"></i>
              SSL Secured
            </div>
            <div className="flex items-center gap-2">
              <i className="bi bi-arrow-repeat text-primary-500"></i>
              Cancel Anytime
            </div>
            <div className="flex items-center gap-2">
              <i className="bi bi-headset text-primary-500"></i>
              24/7 Support
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
