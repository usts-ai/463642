import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white bg-opacity-90 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          <h1 className={`font-bold text-2xl md:text-3xl ${scrolled ? 'text-[#40E0D0]' : 'text-white'}`}>
            PawsHome
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-8">
          {['Accueil', 'Comment ça marche', 'Devenir gardien', 'Trouver un gardien', 'Témoignages'].map((item) => (
            <motion.a
              key={item}
              href="#"
              className={`font-medium hover:text-[#40E0D0] transition-colors ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
          <motion.button
            className="bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-6 py-2 rounded-full font-medium transition-all"
            whileHover={{ scale: 1.05, boxShadow: '0px 5px 15px rgba(64, 224, 208, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Connexion
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`${scrolled ? 'text-gray-800' : 'text-white'}`}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          className="md:hidden bg-white absolute w-full shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-3">
            <nav className="flex flex-col space-y-4 py-4">
              {['Accueil', 'Comment ça marche', 'Devenir gardien', 'Trouver un gardien', 'Témoignages'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-800 hover:text-[#40E0D0] font-medium transition-colors"
                >
                  {item}
                </a>
              ))}
              <button className="bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-6 py-2 rounded-full font-medium transition-all w-full">
                Connexion
              </button>
            </nav>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
