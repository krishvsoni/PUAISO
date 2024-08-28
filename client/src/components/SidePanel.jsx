import React, { useState } from "react";
import { Link } from "react-router-dom";

const SidePanel = () => {
  const [isOpen, setIsOpen] = useState(false);

  const togglePanel = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed top-[200px] left-0 flex items-center z-30">
        {/* Panel Container */}
        <div className="backdrop-blur-3xl w-[80px] h-[270px] flex flex-col items-center py-6 rounded-r-[30px] shadow-2xl">
          {/* Search Icon */}
          <div className="mb-8 cursor-pointer">
            <img src="/search.png" alt="Search" className="w-8 h-8" />
          </div>

          {/* Refresh Icon */}
          <Link to="/events">
            <div className="mb-8 cursor-pointer">
              <img src="/ongoing.png" alt="Ongoing" className="w-8 h-8" />
            </div>
          </Link>

          {/* Chat Icon */}
          <div className="mb-8 cursor-pointer">
            <img src="/certificate.png" alt="Certificate" className="w-8 h-8" />
          </div>

          {/* Clock Icon */}
          <Link to="/history">
            <div className="cursor-pointer">
              <img src="/history.png" alt="History" className="w-8 h-8" />
            </div>
          </Link>
        </div>
      </div>
  );
};

export default SidePanel;
