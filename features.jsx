import React from "react";

const featuresData = [
  { title: "Design", desc: "Beautifully crafted designs for every project." },
  { title: "Development", desc: "High-quality development tailored to your needs." },
  { title: "Support", desc: "Reliable support and guidance at every step." },
];

const Features = () => {
  return (
    <section className="py-20 px-16 bg-white">
      <h2 className="text-4xl font-bold text-center text-primary mb-12">Our Features</h2>
      <div className="grid grid-cols-3 gap-12 max-w-6xl mx-auto">
        {featuresData.map((feature, index) => (
          <div key={index} className="p-6 rounded-lg shadow hover:shadow-lg transition bg-bg">
            <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
            <p className="text-gray-700">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
