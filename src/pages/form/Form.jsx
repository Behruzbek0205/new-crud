import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = ({ onLogin }) => {
  const [parol, setParol] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    e.preventDefault();
    if (name === "Dioo1505" && parol === "2003") {
      if (onLogin) onLogin();
    } else {
      alert("Xatolik yuz berdi");
    }
    setName("");
    setParol("");
  };

  return (
    <div className="crud w-full h-screen flex items-center justify-center bg-[#FEAF00]">
      <form
        onSubmit={handleChange}
        className="login w-[400px] p-6 bg-white rounded-xl shadow-md"
      >
        <h1 className="text-[32px] font-bold mb-4 text-center text-[#000000]">
          CRUD OPERATIONS
        </h1>
        <div className="text mb-6 text-center">
          <h3 className="font-semibold text-[27px]">Sign In</h3>
          <p className="text-[#6C6C6C] text-[16px] font-normal">
            Enter your credentials to access your account
          </p>
        </div>
        <div className="input flex flex-col gap-4">
          <label
            htmlFor="name"
            className="font-medium text-[#6C6C6C] relative top-3"
          >
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg p-2 border-[#E5E5E5] outline-none"
          />

          <label
            htmlFor="password"
            className="font-medium text-[#6C6C6C] relative top-3"
          >
            Password
          </label>
          <input
            type="password"
            placeholder="Password"
            value={parol}
            onChange={(e) => setParol(e.target.value)}
            className="border rounded-lg p-2 border-[#E5E5E5] outline-none"
          />
        </div>
        <button
          type="submit"
          className="bg-[#FEAF00] text-white w-full mt-6 py-2 rounded-lg"
        >
          SIGN IN
        </button>
        <p className="text-center text-sm mt-3 text-gray-600">
          Forgot your password?{" "}
          <span className="text-[#FEAF00] cursor-pointer hover:underline">
            Reset Password
          </span>
        </p>
      </form>
    </div>
  );
};

export default Form;
