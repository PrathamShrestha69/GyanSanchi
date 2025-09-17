import React, { useState } from "react";
import { Link } from "react-router";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  toggleMenu;
  return (
    <>
      {/* desktop view - hidden on small devices */}
      <div className="hidden md:flex flex-row justify-between">
        <div className="lg:text-3xl md:text-2xl font-bold px-5 py-3 md:p-2.5 left-1 mt-1 lg:ml-5">
          <Link to={"/"}>
            {" "}
            <span className="gradient-text">Sanchi</span> Gyan
          </Link>
        </div>
        <nav className="flex flex-row mr-5 gap-x-5">
          <div className="p-4 mt-2">
            <Link to={"/"} className="p-3 rounded-4xl hover:bg-gray-400">
              Home
            </Link>
          </div>
          <div className="p-4 mt-2">
            <Link to={"/notes"} className="p-3 rounded-4xl hover:bg-gray-400">
              Notes
            </Link>
          </div>
          <div className="p-4 mt-2">
            <Link to={"/video"} className="p-3 rounded-4xl hover:bg-gray-400">
              Live
            </Link>
          </div>
          <div className="p-4 mt-4 btn btn-primary rounded-3xl">
            <Link to={"/login"}>Login</Link>
          </div>
          <div className="p-4 mt-2">
            <label className="toggle text-base-content">
              <input
                type="checkbox"
                value="retro"
                className="theme-controller"
              />

              <svg
                aria-label="sun"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </g>
              </svg>

              <svg
                aria-label="moon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </g>
              </svg>
            </label>
          </div>
        </nav>
      </div>

      {/* mobile view - visible only on small devices */}
      <div className="md:hidden">
        <div className="flex justify-between items-center p-4">
          {/* Logo */}
          <div className="text-xl font-bold">
            <Link to={"/"}>
              {" "}
              <span className="gradient-text">Sanchi</span> Gyan
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="p-2" onClick={toggleMenu}>
            {isMobileMenuOpen ? <RxCross2 /> : <GiHamburgerMenu />}
          </button>
        </div>

        {/* Mobile menu items (you can toggle this with state) */}
        {isMobileMenuOpen && (
          <div className="px-4 pb-4 space-y-2">
            <div className="block">
              <Link
                to={"/"}
                className="block p-3 rounded-lg hover:bg-gray-400"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </div>
            <div className="block">
              <Link
                to={"/notes"}
                className="block p-3 rounded-lg hover:bg-gray-400"
                onClick={closeMobileMenu}
              >
                Notes
              </Link>
            </div>
            <div className="block">
              <Link
                to={"/video"}
                className="block p-3 rounded-lg hover:bg-gray-400"
                onClick={closeMobileMenu}
              >
                Live
              </Link>
            </div>
            <div className="block">
              <Link
                to={"/login"}
                className="btn btn-primary w-full rounded-lg"
                onClick={closeMobileMenu}
              >
                Login
              </Link>
            </div>

            {/* Theme toggle for mobile */}
            <div className="flex justify-center pt-2">
              <label className="toggle text-base-content">
                <input
                  type="checkbox"
                  value="retro"
                  className="theme-controller"
                />

                <svg
                  aria-label="sun"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="4"></circle>
                    <path d="M12 2v2"></path>
                    <path d="M12 20v2"></path>
                    <path d="m4.93 4.93 1.41 1.41"></path>
                    <path d="m17.66 17.66 1.41 1.41"></path>
                    <path d="M2 12h2"></path>
                    <path d="M20 12h2"></path>
                    <path d="m6.34 17.66-1.41 1.41"></path>
                    <path d="m19.07 4.93-1.41 1.41"></path>
                  </g>
                </svg>

                <svg
                  aria-label="moon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                  </g>
                </svg>
              </label>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
