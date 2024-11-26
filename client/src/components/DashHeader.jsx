/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { get } from "../utils/API";

const DashHeader = ({
  toggleAnnouncementsPopup,
  toggleNotificationPopup,
  toggleProfilePopup,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAnnouncementBadge, setShowAnnouncementBadge] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [teamLeaderId, setTeamLeaderId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      fetchProfileDetails();
    } else {
      navigate("/login");
    }
  }, [navigate]);

  const fetchProfileDetails = async () => {
    try {
      const response = await get("/api/profile");
      const { uniqueID } = response.data;
      fetchTeamDetails(uniqueID);
    } catch (error) {
      console.error("Error fetching profile details:", error);
    }
  };

  const fetchTeamDetails = async (uniqueID) => {
    try {
      const response = await get(`/api/team-details-by-participant/${uniqueID}`);
      if (response.status === 200) {
        setTeamLeaderId(response.data.teamLeaderId);
      }
    } catch (error) {
      console.error("Error fetching team details:", error);
    }
  };

  const handleHackathonClick = () => {
    if (teamLeaderId) {
      navigate(`/hackathondetails/${teamLeaderId}`);
    } else {
      navigate("/teamup");
    }
  };

  const handleAnnouncementClick = () => {
    toggleAnnouncementsPopup();
    setShowAnnouncementBadge(false);
  };

  const handleMenuToggle = () => {
    setIsMenuOpen(prevState => !prevState);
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
    <header ref={headerRef} className="header-section flex justify-between items-center mx-2 lg:mx-0 py-2 px-4 lg:px-6 xl:px-8 backdrop-blur-lg shadow-lg rounded-[30px] z-40 relative">
      <div className="flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
        <div className="flex items-center gap-2">
          <img
            src="../../public/logo.png"
            alt="PUAISO Logo"
            className="h-10 lg:h-12 xl:h-14"
          />
          <Link to="/dashboard">
            <p className="text-[#3E3F4E] text-[23px] font-extrabold roboto-flex lg:text-xl xl:text-2xl relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
              PUAISO
            </p>
          </Link>
        </div>
        <nav className="md:flex hidden space-x-8 font-bold text-[#87868A]">
          <Link to="/events#event" className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Event
          </Link>
          <Link to="/events#workshop" className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Workshop
          </Link>
          <Link to="/events#seminar" className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Seminar
          </Link>
          <p onClick={handleHackathonClick} className="hover:text-black relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Hackathon
          </p>
        </nav>
      </div>

      {isAuthenticated && (
        <div className="flex items-center md:space-x-6 space-x-4">
          <div className="relative flex items-center transition-transform duration-300 ease-in-out hover:scale-110">
            <a href="#" onClick={handleAnnouncementClick}>
              <img
                src="/announce.png"
                alt="announcement"
                className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6 xl:w-10 xl:h-10 cursor-pointer"
              />
              {showAnnouncementBadge && (
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-600 rounded-full"></span>
              )}
            </a>
          </div>
          <div className="relative flex items-center transition-transform duration-300 ease-in-out hover:scale-110">
            <a href="#" onClick={toggleNotificationPopup}>
              <img
                src="/notify.png"
                alt="notification"
                className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6 xl:w-10 xl:h-10 cursor-pointer"
              />
            </a>
          </div>
          <div className="relative flex items-center transition-transform duration-300 ease-in-out hover:scale-110">
            <a href="#" onClick={toggleProfilePopup}>
              <img
                src="/profile.png"
                alt="profile"
                className="w-5 h-5 md:w-6 md:h-6 lg:w-6 lg:h-6 xl:w-10 xl:h-10 cursor-pointer"
              />
            </a>
          </div>
          <button onClick={handleMenuToggle} aria-label="Toggle navigation menu relative inline-block transition-transform duration-300 ease-in-out hover:scale-110"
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
        <div className="animate-slide-in-top absolute right-3 top-[67px] backdrop-blur-[300px] flex flex-row justify-start bg-white bg-opacity-[100%] z-20 rounded-[20px] text-right">
          <nav className="flex flex-col font-medium text-xl w-[140px] space-y-4 pr-5 py-8">
            <Link to="/events#event" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Event
            </Link>
            <Link to="/events#workshop" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Workshop
            </Link>
            <Link to="/events#seminar" className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" style={{ color: "#29292B" }}>
              Seminar
            </Link>
            <p onClick={handleHackathonClick} className="outfit relative inline-block transition-transform duration-300 ease-in-out hover:scale-110 cursor-pointer" style={{ color: "#29292B" }}>
              Hackathon
            </p>
          </nav>
        </div>
      )}
      <style>
        {`
          @keyframes slideInTop {
            0% {
              transform: translateY(-20%);
              opacity: 0;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }
          .animate-slide-in-top {
            animation: slideInTop 0.5s ease-out;
          }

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

DashHeader.propTypes = {
  toggleAnnouncementsPopup: PropTypes.func.isRequired,
  toggleNotificationPopup: PropTypes.func.isRequired,
  toggleProfilePopup: PropTypes.func.isRequired,
};

export default DashHeader;