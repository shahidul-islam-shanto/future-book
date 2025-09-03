import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <nav className="container-2">
        <div className="navbar bg-nu10">
          <div className="navbar-start">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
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
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <Link to={"/"}>Home</Link>
                </li>
                <li>
                  <Link to={"/listedBooks"}>Listed Books</Link>
                </li>
                <li>
                  <Link to={"/pagesToRead"}>Pages to Read</Link>
                </li>
              </ul>
            </div>
            <a className="btn btn-ghost text-xl">Book Vibe</a>
          </div>
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1">
              <li>
                <Link to={"/"}>Home</Link>
              </li>
              <li>
                <Link to={"/listedBooks"}>Listed Books</Link>
              </li>
              <li>
                <Link to={"/pagesToRead"}>Pages to Read</Link>
              </li>
            </ul>
          </div>
          <div className="navbar-end">
            <Link
              to={"/pagesToRead"}
              className="px-4 py-2 bg-primary text-nu10 font-semibold rounded-lg mr-3"
            >
              Sign In
            </Link>
            <button className="px-4 py-2 bg-secondary1 text-nu10 font-semibold rounded-lg">
              Sign Up
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
