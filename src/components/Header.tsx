import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">E</span>
            </div>
            <span className="text-white text-xl md:text-2xl font-bold">Email Library</span>
          </motion.div>

          <div className="hidden md:flex items-center space-x-6">
            <motion.a
              href="#dashboard"
              whileHover={{ y: -2 }}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Dashboard
            </motion.a>
            <motion.a
              href="#recherche"
              whileHover={{ y: -2 }}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Recherche
            </motion.a>
            <motion.a
              href="#blocs"
              whileHover={{ y: -2 }}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Blocs
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-medium shadow-lg hover:shadow-cyan-500/50 transition-all"
            >
              Administration
            </motion.button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 space-y-3 pb-4"
          >
            <a href="#dashboard" className="block text-gray-300 hover:text-cyan-400 transition-colors">Dashboard</a>
            <a href="#recherche" className="block text-gray-300 hover:text-cyan-400 transition-colors">Recherche</a>
            <a href="#blocs" className="block text-gray-300 hover:text-cyan-400 transition-colors">Blocs</a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-medium">
              Administration
            </button>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;
