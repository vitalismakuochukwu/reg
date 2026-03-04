import React from 'react';

const Services = () => {
  return (
    <section id="services" className="bg-slate-50 px-8 py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-indigo-600">Features & Services</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="transform rounded-lg border border-slate-200 bg-white p-8 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
            <span className="mb-4 block text-4xl">📝</span>
            <h3 className="mb-4 text-xl font-semibold text-indigo-600">One-Click Registration</h3>
            <p className="text-slate-600">Our intuitive interface allows you to select your level and session, then browse and add courses with a single click. The system automatically prevents clashes and ensures you meet all prerequisites.</p>
          </div>
          <div className="transform rounded-lg border border-slate-200 bg-white p-8 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
            <span className="mb-4 block text-4xl">⚙️</span>
            <h3 className="mb-4 text-xl font-semibold text-indigo-600">Real-Time Course Sync</h3>
            <p className="text-slate-600">The portal syncs directly with departmental course catalogs in real-time. This guarantees you are always choosing from the most current and valid list of available courses for your program.</p>
          </div>
          <div className="transform rounded-lg border border-slate-200 bg-white p-8 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
            <span className="mb-4 block text-4xl">🖨️</span>
            <h3 className="mb-4 text-xl font-semibold text-indigo-600">Instant PDF Generation</h3>
            <p className="text-slate-600">Once your registration is complete, generate and download an official, print-ready PDF of your course form. Perfect for departmental submissions and personal record-keeping.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;