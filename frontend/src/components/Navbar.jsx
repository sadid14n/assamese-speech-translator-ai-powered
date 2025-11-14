import React, { useState, useEffect } from 'react';
import { FaMicrophone, FaPlay, FaStop, FaVolumeUp } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-glass-darker/80 backdrop-blur-lg py-2 shadow-lg' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg">
            <FaVolumeUp className="text-white text-xl" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Assamese Voice Translator
          </h1>
        </div>
        
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-200 hover:text-white font-medium transition-colors hover:bg-white/10 px-3 py-2 rounded-lg">
            Home
          </a>
          <a href="#how-it-works" className="text-gray-300 hover:text-white font-medium transition-colors hover:bg-white/10 px-3 py-2 rounded-lg">
            How it works
          </a>
          <a href="#about" className="text-gray-300 hover:text-white font-medium transition-colors hover:bg-white/10 px-3 py-2 rounded-lg">
            About
          </a>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 rounded-lg font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-all duration-200">
            Log in
          </button>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-medium shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:-translate-y-0.5">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
