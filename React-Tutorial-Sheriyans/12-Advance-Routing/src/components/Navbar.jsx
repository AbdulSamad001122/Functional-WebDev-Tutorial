import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between py-4 px-8 bg-cyan-900">
      <h2 className="text-xl font-bold">Samad</h2>
      <div className="flex gap-10 text-lg font-bold">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/product">Product</Link>
      </div>
    </div>
  );
};

export default Navbar;
