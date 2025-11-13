import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-bg px-16">
      <div className="text-center max-w-3xl">
        <h1 className="text-6xl font-bold text-primary mb-6">
          Craft Perfect Stories for Your Brand
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          Transform your ideas into visually stunning experiences with Roastory.
        </p>
        <button className="bg-secondary text-white px-10 py-3 rounded-lg hover:bg-accent transition">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Hero;
