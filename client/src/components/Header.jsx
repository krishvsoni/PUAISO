import  { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="container mx-auto py-3 lg:py-6 xl:py-2 backdrop-blur-lg shadow-lg rounded-[30px] z-10 xl:px-2 px-3">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          <div className="flex items-center gap-2">
            <img
              src="logo.png"
              alt="PUAISO Logo"
              className="h-10 lg:h-12 xl:h-14"
            />
            <Link to="/">
              <p className="text-[#3E3F4E] text-[23px] font-extrabold roboto-flex lg:text-xl xl:text-2xl">
                PUAISO
              </p>
            </Link>
          </div>
          <nav className="lg:flex hidden space-x-8 text-[#000000] opacity-[45%]  outfit font-bold text-[18px]">
            <Link to="/events#event" className="hover:text-black">
              Event
            </Link>
            <Link to="/events#workshop" className="hover:text-black">
              Workshop
            </Link>
            <Link to="/events#seminar" className="hover:text-black">
              Seminar
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          {/* "Already a member?" Text, visible only on large screens */}
          <p className="text-[#3E3F4E] text-sm lg:text-[21px] xl:text-[21px] hidden lg:block outfit">
            Already a member?
          </p>
          <Link to="/login" className="lg:block hidden">
            <button className="bg-[#29292B] text-white px-6 py-1 rounded-full outfit lg:px-8 lg:py-2 xl:px-10 xl:py-3">
              Login
            </button>
          </Link>
          {/* Mobile view with Hamburger Menu */}
          <div className="lg:hidden flex items-center space-x-1">
            <Link to="/login">
              <button className="bg-[#29292B] text-white px-4 py-1 rounded-full outfit">
                Login
              </button>
            </Link>
            <button
              aria-label="Toggle navigation menu"
              className="flex justify-center w-8 h-8 rounded-xl"
              onClick={handleToggle}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-[#3E3F4E]"
              >
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Menu with Blur Background */}
      {isMenuOpen && (
        <div className="absolute right-3 top-[67px] backdrop-blur-[300px]  flex flex-row justify-start bg-white bg-opacity-[100%] z-20 rounded-[30px] text-right">
          <nav className="flex flex-col font-medium text-xl w-[140px] space-y-4 pr-5 py-8">
            <Link to="/events#event" className="outfit" style={{ color: "#29292B" }}>
              Event
            </Link>
            <Link to="/events#workshop" className="outfit" style={{ color: "#29292B" }}>
              Workshop
            </Link>
            <Link to="/events#seminar" className="outfit" style={{ color: "#29292B" }}>
              Seminar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
