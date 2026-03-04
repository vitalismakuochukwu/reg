import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white px-[5%] py-4 shadow-md">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-indigo-600 no-underline">CourseReg Portal</Link>
        
        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex list-none gap-6">
            <li><a href="#home" className="text-base font-semibold text-slate-600 no-underline transition-colors duration-300 hover:text-indigo-600">Home</a></li>
            <li><a href="#about" className="text-base font-semibold text-slate-600 no-underline transition-colors duration-300 hover:text-indigo-600">About</a></li>
            <li><a href="#services" className="text-base font-semibold text-slate-600 no-underline transition-colors duration-300 hover:text-indigo-600">Services</a></li>
            <li><a href="#contact" className="text-base font-semibold text-slate-600 no-underline transition-colors duration-300 hover:text-indigo-600">Contact</a></li>
          </ul>

          <div className="flex gap-4">
            <Link to="/register" className="cursor-pointer rounded-md bg-indigo-600 px-5 py-2.5 font-bold text-white no-underline transition-colors duration-300 hover:bg-indigo-700">Student Signup</Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-2xl text-slate-800">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mt-4 flex flex-col items-center gap-4 md:hidden">
          <a href="#home" className="w-full text-center font-semibold text-slate-600" onClick={toggleMenu}>Home</a>
          <a href="#about" className="w-full text-center font-semibold text-slate-600" onClick={toggleMenu}>About</a>
          <a href="#services" className="w-full text-center font-semibold text-slate-600" onClick={toggleMenu}>Services</a>
          <a href="#contact" className="w-full text-center font-semibold text-slate-600" onClick={toggleMenu}>Contact</a>
          <Link to="/register" className="w-full cursor-pointer rounded-md bg-indigo-600 py-2.5 text-center font-bold text-white no-underline">Student Signup</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;