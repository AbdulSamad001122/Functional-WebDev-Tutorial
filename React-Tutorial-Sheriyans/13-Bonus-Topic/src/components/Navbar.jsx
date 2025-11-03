import React from "react";

const Navbar = (props) => {
  function ChangeTheme () {
    props.setTheme("Dark");
  };
  return (
    <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-800 p-4">
      <p className="mr-4 text-gray-800 dark:text-gray-300">
        Current Theme: {props.setTheme}
      </p>
      <button
        onClick={ChangeTheme}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md cursor-pointer active:scale-50 hover:bg-blue-700 transition-all duration-300"
      >
        Change Theme
      </button>
    </div>
  );
};

export default Navbar;
