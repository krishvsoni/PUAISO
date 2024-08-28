import React from "react";
import AnnouncementCard from "./Cards/AnnouncementCard/AnnouncementCard";

const Announcements = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Announcement Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-[400px] top-[-180px] md:w-[600px] md:top-[-250px] md:right-[-20px] p-4 lg:top-[-110px] lg:right-[-150px] border-2 border-white">
        {/* Announcement Text */}
        <AnnouncementCard />
      </div>
    </div>
  );
};

export default Announcements;
