import React, { useState } from "react";
import { Link } from "react-router-dom";

const DashHeader = ({
  toggleAnnouncementsPopup,
  toggleNotificationPopup,
  toggleProfilePopup,
  isProfileOpen,
  isNotificationOpen,
  isAnnouncementsOpen,
  Profile,
  Notification,
  Announcements,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <header class="flex justify-between items-center py-2 px-4 lg:px-6 xl:px-8 backdrop-blur-lg shadow-lg rounded-[30px] z-10 relative">
      <div class="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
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
        <nav class="lg:flex hidden space-x-8 font-bold text-[#87868A]">
          <Link to="/events#event" class="hover:text-black">
            Event
          </Link>
          <Link to="/events#workshop" class="hover:text-black">
            Workshop
          </Link>
          <Link to="/events#seminar" class="hover:text-black">
            Seminar
          </Link>
        </nav>
      </div>
      <div class="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
        <a href="#" class="lg:pr-3" onClick={toggleAnnouncementsPopup}>
          <img
            src="/announce.png"
            alt="announcement"
            class="w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12"
          />
        </a>
        <a href="#" class="lg:pr-3" onClick={toggleNotificationPopup}>
          <img
            src="/notify.png"
            alt="notification"
            class="w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12"
          />
        </a>
        <a href="#" class="lg:pr-7" onClick={toggleProfilePopup}>
          <img
            src="/profile.png"
            alt="profile"
            class="w-8 h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 cursor-pointer"
          />
        </a>
        <div className="lg:hidden flex items-center space-x-2">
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
              className="text-black"
            >
              <line x1="4" y1="8" x2="20" y2="8" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="16" x2="20" y2="16" />
            </svg>
          </button>
        </div>
      </div>
      {/* Dropdown Menu with Blur Background */}
      {isMenuOpen && (
        <div className="absolute right-3 top-[67px] backdrop-blur-[300px]  flex flex-row justify-start bg-white bg-opacity-[100%] z-20 rounded-[30px] text-right">
          <nav className="flex flex-col font-medium text-xl w-[140px] space-y-4 pr-5 py-8">
            <Link to="/events#event" className="outfit" style={{ color: "#29292B" }}>
              Event
            </Link>
            <Link
              to="/workshops#workshop"
              className="outfit"
              style={{ color: "#29292B" }}
            >
              Workshop
            </Link>
            <Link to="/seminars#seminar" className="outfit" style={{ color: "#29292B" }}>
              Seminar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default DashHeader;
