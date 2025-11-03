import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="nowrap  flex flex-col justify-center items-center font-bold gap-4 text-2xl underline text-align h-screen w-full bg-zinc-900 color-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        {/* <h2>Main Page</h2> */}
      </div>
    </>
  );
};

export default App;
