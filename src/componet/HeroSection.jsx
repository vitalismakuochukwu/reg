import React from 'react';
import { Link } from 'react-router-dom';
import HeroBg from '../assets/image.png';

const HeroSection = () => {
  return (
    <header
      id="home"
      className="relative bg-cover bg-center px-8 py-20 text-center text-white"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 to-slate-900 opacity-80" />
      <div className="relative">
        <h1 className="mb-4 text-5xl font-bold">University Course Registration, Reimagined</h1>
        <p className="mx-auto mb-10 max-w-2xl text-xl opacity-90">
          Welcome to the future of academic administration. Register courses, view your profile, and print official documents—all in one seamless, user-friendly portal.
        </p>
        <Link to="/register" className="rounded-md bg-teal-400 px-9 py-4 text-lg font-bold text-indigo-900 no-underline transition hover:bg-teal-500">
          Get Started Now
        </Link>
      </div>
    </header>
  );
};

export default HeroSection;