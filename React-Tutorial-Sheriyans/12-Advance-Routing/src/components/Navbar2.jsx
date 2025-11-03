import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between py-4 px-8 bg-cyan-800">
      <button
        onClick={() => {
          navigate(-1);
        }}
        className="bg-green-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 hover:bg-green-800"
      >
        Back
      </button>
      <button
        onClick={() => {
          navigate("/");
        }}
        className="bg-green-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 hover:bg-green-800"
      >
        Return to Home Page
      </button>
      <button
        onClick={() => {
          navigate(+1);
        }}
        className="bg-green-600 px-5 py-2 rounded m-2 cursor-pointer active:scale-95 hover:bg-green-800"
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
