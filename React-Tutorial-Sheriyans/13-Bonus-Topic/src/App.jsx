import React, { useState } from "react";
import Navbar from "./components/Navbar";

const App = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div className="flex flex-col gap-8 bg-zinc-900 w-full h-screen text-white flex justify-center items-center">
      <h1 className="text-9xl font-bold">Theme is {theme}</h1>
      <Navbar theme={theme} setTheme={setTheme} />
    </div>
  );
};

export default App;
App;
