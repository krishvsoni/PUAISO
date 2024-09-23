import  { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const headerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-in-top");
          }
        });
      },
      { threshold: 0.1 }
    );

    const headerElement = headerRef.current;
    if (headerElement) {
      observer.observe(headerElement);
    }

    return () => {
      if (headerElement) {
        observer.unobserve(headerElement);
      }
    };
  }, []);

  return (
    <header ref={headerRef} className="header-section container mx-auto py-3 lg:py-6 xl:py-2 backdrop-blur-lg shadow-lg rounded-[30px] z-40 px-4 lg:px-6 xl:px-8 relative">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          <div className="flex items-center gap-2">
            <img
              src="logo.png"
              alt="PUAISO Logo"
              className="h-10 lg:h-12 xl:h-14"
            />
            <Link to="/">
              <p className="text-[#3E3F4E] text-[23px] font-extrabold roboto-flex lg:text-xl xl:text-2xl relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                PUAISO
              </p>
            </Link>
          </div>
          <nav className="md:flex hidden space-x-8 text-[#000000] opacity-[45%]  outfit font-bold text-[18px]">
            <Link to="" className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
              Event
            </Link>
            <Link to="" className="hover:text-blackrelative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
              Workshop
            </Link>
            <Link to="" className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
              Seminar
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          {/* "Already a member?" Text, visible only on large screens */}
          <p className="text-[#3E3F4E] text-sm lg:text-[21px] xl:text-[21px] hidden md:block outfit">
            Already a member?
          </p>
          <Link to="/login" className="md:block hidden">
            <button className="bg-[#29292B] text-white px-6 py-1 rounded-full outfit lg:px-8 lg:py-2 xl:px-10 xl:py-3">
              Login
            </button>
          </Link>
          {/* Mobile view with Hamburger Menu */}
          <div className="md:hidden flex items-center space-x-1">
            <Link to="/login">
              <button className="bg-[#29292B] text-white px-4 py-1 rounded-full outfit">
                Login
              </button>
            </Link>
            <button
              aria-label="Toggle navigation menu"
              className="flex justify-center w-8 h-8 rounded-xl relative transition-transform duration-300 ease-in-out hover:scale-110"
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
            <Link to="" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Event
            </Link>
            <Link to="" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Workshop
            </Link>
            <Link to="" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Seminar
            </Link>
          </nav>
        </div>
      )}
      <style>
        {`
          .header-section {
  opacity: 0;
  transform: translateY(-50px); /* Slide in from the top */
  transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

/* Slide in and fade in */
.header-section.slide-in-top {
  opacity: 1;
  transform: translateY(0); /* Move to its original position */
}
        `}
      </style>
    </header>
  );
};

export default Header;
