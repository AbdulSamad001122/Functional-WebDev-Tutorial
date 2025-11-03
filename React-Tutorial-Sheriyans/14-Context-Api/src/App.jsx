import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Button from "./components/Button";
import { useContext } from "react";
import { ThemeDataContext } from "./context/ThemeContext";

const App = () => {
  const [theme] = useContext(ThemeDataContext);

  return (
    <div className="app-container">
      <Navbar />
      <Button />
      <div className="center-content">
        <h1>{theme}</h1>
      </div>
    </div>
  );
};

export default App;
