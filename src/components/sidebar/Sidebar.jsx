import React from "react";
import { Link } from "react-router-dom";
import Hind from "../../assets/hind.png";
import { AiOutlineHome } from "react-icons/ai";
import { CiBookmark } from "react-icons/ci";
import { FaGraduationCap } from "react-icons/fa";
import { IoLogoUsd } from "react-icons/io5";
import { LuFileChartColumn } from "react-icons/lu";
import { IoMdSettings } from "react-icons/io";
import { MdOutlineLogin } from "react-icons/md";
import { MdOutlineArrowCircleLeft } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { FaRegBell } from "react-icons/fa6";

const Sidebar = () => {
  return (
    <section className="w-full flex">
      <div className="w-[270px] h-screen bg-[#F2EAE1]">
        <div className="top">
          <h1 className="text-[20px] font-bold pl-[37px] pt-[18px]">
            CRUD OPERATIONS
          </h1>
        </div>
        <div className="user">
          <img
            src={Hind}
            alt="hind"
            className="rounded-[50%] mt-[54px] mx-[60px]"
          />
          <h3 className="font-bold text-[#000000] text-[18px] mx-[65px] mt-1.5">
            Karthi Madesh
          </h3>
          <span className="mx-[100px] text-[#FEAF00]">Admin</span>
        </div>
        <div className="main">
          <ul className="mx-8 flex flex-col gap-4.5 mt-3 ">
            <Link to='/'>
              <li className="w-[193px] h-10 hover:bg-[#FEAF00] flex items-center gap-3 justify-start pl-13 rounded">
                <AiOutlineHome />
                Home
              </li>
            </Link>
            <li className="w-[193px] h-10 flex items-center gap-3 justify-start pl-13  hover:bg-[#FEAF00] rounded">
              <CiBookmark />
              Course
            </li>
            <Link
              to="/student"
              className="w-[193px] h-10 flex items-center gap-3 justify-start pl-13 hover:bg-[#FEAF00] rounded"
            >
              <FaGraduationCap />
              Students
            </Link>

            <li className="w-[193px] h-10 flex items-center gap-3 justify-start pl-13  hover:bg-[#FEAF00] rounded">
              <IoLogoUsd />
              Payment
            </li>
            <li className="w-[193px] h-10 flex items-center gap-3 justify-start pl-13  hover:bg-[#FEAF00] rounded">
              <LuFileChartColumn />
              Report
            </li>
            <li className="w-[193px] h-10 flex items-center gap-3 justify-start pl-13  hover:bg-[#FEAF00] rounded">
              <IoMdSettings />
              Settings
            </li>
          </ul>
        </div>
        <div className="bottom mt-16 ">
          <button className="flex items-center justify-start gap-2.5 pl-22">
            Logout <MdOutlineLogin />
          </button>
        </div>
      </div>
      <div className="left w-[1300px]  h-[60px] flex items-center ">
        <div className="chap ml-8 text-[28px] text-[#C4C4C4]">
          <MdOutlineArrowCircleLeft />
        </div>
        <div className="right flex items-center gap-[27px] ml-[815px]">
          <div className="inpit flex w-[212px] h-9 items-center border-2 border-[#E5E5E5] rounded ">
            <input
              type="text"
              placeholder="Search..."
              className="indent-2.5 outline-none"
            />
            <CiSearch className="text-[#C4C4C4] font-bold text-[18px]" />
          </div>
          <FaRegBell className="text-[#C4C4C4] text-[22px]" />
        </div>
      </div>
    </section>
  );
};

export default Sidebar;
