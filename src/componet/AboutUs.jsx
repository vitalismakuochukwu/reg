import React from 'react';

const AboutUs = () => {
  return (
    <section id="about" className="mx-auto max-w-7xl px-8 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold text-indigo-600">About The Portal</h2>
      <div className="mx-auto max-w-4xl text-center text-lg text-slate-700">
        <p className="mb-6">
          <strong>Our Mission:</strong> To revolutionize the student experience by simplifying and automating the course registration process. We are committed to eliminating the long queues, tedious paperwork, and unnecessary stress that often accompany the start of a new semester. Our goal is to empower students to focus on what truly matters: their education.
        </p>
        <p className="mb-6">
          The CourseReg Portal is a modern, intuitive platform designed with the needs of today's students in mind. Built by a dedicated team of developers and academic administrators, it provides a seamless digital bridge between students and their departments. We handle the complexities of course validation, scheduling, and record-keeping so you don't have to.
        </p>
        <p>
          Whether you're registering for the <strong>Harmattan or Rain semester</strong>, our system guarantees a smooth and error-free experience. Your academic records are kept secure, organized, and are accessible to you 24/7. Welcome to the future of university administration—efficient, reliable, and student-centric.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;