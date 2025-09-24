// src/components/Hero.jsx

import React from 'react';

const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center h-[500px]"
      style={{ backgroundImage: "url('https://via.placeholder.com/1600x600')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div className="text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome to Panchayat Samiti Shirala
          </h1>
          <p className="text-lg md:text-xl font-light">
            Your source for official news, schemes, and local information.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;