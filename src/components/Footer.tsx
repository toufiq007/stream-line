import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <i className="bi bi-lightning-charge-fill text-white text-lg"></i>
              </div>
              <span className="text-xl font-heading font-bold">StreamLine</span>
            </div>
            <p className="text-secondary-300 mb-6 leading-relaxed">
              Streamline your business operations with our powerful SaaS platform. Automate, optimize, and scale with confidence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <i className="bi bi-twitter text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <i className="bi bi-linkedin text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <i className="bi bi-github text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-secondary-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                <i className="bi bi-youtube text-lg"></i>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Features</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Integrations</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">API</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Security</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Careers</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Press</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Partners</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Documentation</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Contact Us</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Status</a></li>
              <li><a href="#" className="text-secondary-300 hover:text-white transition-colors duration-200">Community</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-secondary-400 text-sm">
              <p>&copy; {currentYear} StreamLine. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors duration-200">Cookie Policy</a>
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-secondary-400 text-sm">
              Powered by <span className="text-primary-400 font-semibold">Dev Team</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
