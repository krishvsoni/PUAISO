import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";

const DashHeader = ({
  toggleAnnouncementsPopup,
  toggleNotificationPopup,
  toggleProfilePopup,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAnnouncementBadge, setShowAnnouncementBadge] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const handleAnnouncementClick = () => {
    toggleAnnouncementsPopup();
    setShowAnnouncementBadge(false);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(prevState => !prevState);
  };

  return (
    <header className="flex justify-between items-center py-2 px-4 lg:px-6 xl:px-8 backdrop-blur-lg shadow-lg rounded-[30px] z-10 relative">
      <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
        <div className="flex items-center gap-2">
          <img
            src="logo.png"
            alt="PUAISO Logo"
            className="h-10 lg:h-12 xl:h-14"
          />
          <Link to="/dashboard">
            <p className="text-[#3E3F4E] text-[36px] font-extrabold roboto-flex lg:text-xl xl:text-2xl">
              PUAISO
            </p>
          </Link>
        </div>
        <nav className="lg:flex hidden space-x-8 font-bold text-[#87868A]">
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

      {isAuthenticated && (
        <div className="flex items-center md:space-x-6 space-x-2">
          <div className="relative flex items-center">
            <a href="#" onClick={handleAnnouncementClick}>
              <img
                src="/announce.png"
                alt="announcement"
                className="w-6 h-6 lg:w-10 lg:h-10 xl:w-12 xl:h-12"
              />
              {showAnnouncementBadge && (
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-full"></span>
              )}
            </a>
          </div>
          <div className="relative flex items-center">
            <a href="#" onClick={toggleNotificationPopup}>
              <img
                src="/notify.png"
                alt="notification"
                className="w-6 h-6 lg:w-10 lg:h-10 xl:w-12 xl:h-12"
              />
            </a>
          </div>
          <div className="relative flex items-center">
            <a href="#" onClick={toggleProfilePopup}>
              <img
                src="/profile.png"
                alt="profile"
                className="w-6 h-6 lg:w-10 lg:h-10 xl:w-12 xl:h-12 cursor-pointer"
              />
            </a>
          </div>
          <button onClick={handleMenuToggle} aria-label="Toggle navigation menu"
              className="flex justify-center w-8 h-8 rounded-xl sm:hidden">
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
      )}
      
      {isMenuOpen && (
        <div className="absolute right-3 top-[67px] backdrop-blur-[300px] flex flex-row justify-start bg-white bg-opacity-[100%] z-20 rounded-[30px] text-right">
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

DashHeader.propTypes = {
  toggleAnnouncementsPopup: PropTypes.func.isRequired,
  toggleNotificationPopup: PropTypes.func.isRequired,
  toggleProfilePopup: PropTypes.func.isRequired,
};

export default DashHeader;
