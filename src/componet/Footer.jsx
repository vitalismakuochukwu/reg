import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-8 py-16">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-2 md:text-left">
          {/* About Section */}
          <div>
            <h3 className="mb-4 text-xl font-bold">CourseReg Portal</h3>
            <p className="text-slate-300">
              Simplifying the academic journey for students with a seamless and efficient course registration experience.
            </p>
          </div>
          {/* Quick Links Section */}
          <div>
            <h3 className="mb-4 text-xl font-bold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-slate-300 no-underline transition-colors hover:text-white">Home</a></li>
              <li><a href="#about" className="text-slate-300 no-underline transition-colors hover:text-white">About</a></li>
              <li><a href="#services" className="text-slate-300 no-underline transition-colors hover:text-white">Services</a></li>
              <li><a href="#contact" className="text-slate-300 no-underline transition-colors hover:text-white">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-slate-400">
          <p>&copy; 2025/2026 Course Registration Portal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;