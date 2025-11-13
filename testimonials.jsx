import React from "react";

const testimonials = [
  { name: "Alice", text: "Roastory transformed our brand storytelling!" },
  { name: "Bob", text: "Professional, creative, and easy to work with." },
  { name: "Charlie", text: "Highly recommend their design and support team." },
];

const Testimonials = () => {
  return (
    <section className="py-20 px-16 bg-bg">
      <h2 className="text-4xl font-bold text-center text-primary mb-12">Testimonials</h2>
      <div className="flex gap-8 justify-center">
        {testimonials.map((t, index) => (
          <div key={index} className="p-6 bg-white rounded-lg shadow max-w-sm">
            <p className="text-gray-700 mb-4">"{t.text}"</p>
            <p className="font-semibold text-gray-900">- {t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
