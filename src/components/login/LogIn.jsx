import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../../redux/userSlice";

const LogIn = () => {
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");

  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!url || !name || !email || !number || !phone || !date) {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    const input = { url, name, email, number, phone, date };
    dispatch(addUser(input));

    setUrl("");
    setName("");
    setEmail("");
    setNumber("");
    setPhone("");
    setDate("");
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div className="w-[400px] bg-[#F2EAE1] rounded-2xl p-4 mt-[-600px] ml-[700px]">
        <h1 className="text-center text-2xl font-bold mb-4">Add User</h1>
        <div className="flex flex-col gap-4">
          <input
            type="url"
            placeholder="Image URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
          <input
            type="text"
            placeholder="Firstname"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
          <input
            type="number"
            placeholder="Phone Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
          <input
            type="number"
            placeholder="Enroll Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-10 border-2 border-[#FEAF00] rounded-xl px-3 outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full h-10 bg-[#FEAF00] rounded-xl mt-4 text-white font-semibold"
        >
          Submit
        </button>
      </div>
    </form>
  );
};

export default LogIn;
