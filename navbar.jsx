import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-16 bg-white shadow-md">
      <div className="text-2xl font-bold text-primary">Roastory</div>
      <ul className="flex gap-8 text-gray-700">
        <li className="hover:text-primary cursor-pointer">Home</li>
        <li className="hover:text-primary cursor-pointer">Features</li>
        <li className="hover:text-primary cursor-pointer">Testimonials</li>
        <li className="hover:text-primary cursor-pointer">Contact</li>
      </ul>
      <button className="bg-secondary text-white px-6 py-2 rounded-lg hover:bg-accent transition">
        Get Started
      </button>
    </nav>
  );
};

export default Navbar;
