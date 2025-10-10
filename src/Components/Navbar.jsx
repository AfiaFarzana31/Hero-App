import React from "react";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 font-semibold rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a
                onClick={() => navigate("/")}
                className="hover:text-purple-600 transition-colors"
              >
                Home
              </a>
            </li>
            <li>
              <a
                onClick={() => navigate("/apps")}
                className="hover:text-purple-600 transition-colors"
              >
                Apps
              </a>
            </li>
            <li>
              <a
                onClick={() => navigate("/installation")}
                className="hover:text-purple-600 transition-colors"
              >
                Installation
              </a>
            </li>
          </ul>
        </div>
        <a
          onClick={() => navigate("/")}
          className="btn btn-ghost text-xl text-indigo-900 hover:text-purple-400 transition-colors"
        >
          <span>
            <img src={logo} alt="Hero Logo" className="h-6 w-auto" />
          </span>
          TapNest
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal font-semibold px-1">
          <li>
            <a
              onClick={() => navigate("/")}
              className="hover:text-purple-600 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              onClick={() => navigate("/apps")}
              className="hover:text-purple-600 transition-colors"
            >
              Apps
            </a>
          </li>
          <li>
            <a
              onClick={() => navigate("/installation")}
              className="hover:text-purple-600 transition-colors"
            >
              Installation
            </a>
          </li>
        </ul>
      </div>
      <div className="navbar-end">
        <a
          href="https://github.com/AfiaFarzana31"
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-gradient-to-br from-purple-700 to-purple-400 text-white gap-2"
        >
          <i class="fa-brands fa-github"></i> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
