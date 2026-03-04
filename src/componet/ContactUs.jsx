import React from 'react';

const ContactUs = () => {
  return (
    <section id="contact" className="bg-slate-50 px-8 py-16">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-center text-3xl font-bold text-indigo-600">Get In Touch</h2>
        <div className="mx-auto max-w-xl rounded-lg bg-white p-8 shadow-lg">
        <form>
          <div className="mb-4">
              <input type="text" placeholder="Your Name" className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div className="mb-4">
              <input type="email" placeholder="Student Email" className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" required />
          </div>
          <div className="mb-4">
              <textarea placeholder="How can we help you? Let us know if you encounter an issue or have a suggestion." rows="5" className="w-full rounded border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" required></textarea>
          </div>
            <button type="submit" className="w-full rounded bg-indigo-600 p-3 font-bold text-white transition-colors hover:bg-indigo-700">Send Message</button>
        </form>
          <div className="mt-8 text-center text-slate-600">
            <p className="font-semibold">For immediate assistance, visit us on campus or send an email.</p>
            <p className="mt-2">📧 support@coursereg.edu | 📍 ICT Centre, Main Campus, Room 102</p>
        </div>
      </div>
      </div>
    </section>
  );
};

export default ContactUs;