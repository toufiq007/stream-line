import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <i className="bi bi-lightning-charge-fill text-white text-lg"></i>
            </div>
            <span className="text-xl sm:text-2xl font-heading font-bold text-secondary-900">
              StreamLine
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Features
            </a>
            <a href="#testimonials" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Testimonials
            </a>
            <a href="#pricing" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Pricing
            </a>
            <a href="#contact" className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Contact
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-secondary-700 hover:text-primary-600 font-medium transition-colors duration-200">
              Sign In
            </button>
            <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-secondary-100 transition-colors duration-200"
          >
            <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'} text-2xl text-secondary-700`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-secondary-200 animate-slide-up">
            <div className="px-4 py-6 space-y-4">
              <a href="#features" className="block text-secondary-700 hover:text-primary-600 font-medium py-2 transition-colors duration-200">
                Features
              </a>
              <a href="#testimonials" className="block text-secondary-700 hover:text-primary-600 font-medium py-2 transition-colors duration-200">
                Testimonials
              </a>
              <a href="#pricing" className="block text-secondary-700 hover:text-primary-600 font-medium py-2 transition-colors duration-200">
                Pricing
              </a>
              <a href="#contact" className="block text-secondary-700 hover:text-primary-600 font-medium py-2 transition-colors duration-200">
                Contact
              </a>
              <div className="pt-4 border-t border-secondary-200 space-y-3">
                <button className="block w-full text-left text-secondary-700 hover:text-primary-600 font-medium py-2 transition-colors duration-200">
                  Sign In
                </button>
                <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
