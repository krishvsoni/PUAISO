import React from "react";

const Announcements = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Announcement Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-[700px] h-[300px] p-8 ml-[450px] mb-[210px] border-2 border-white">
        {/* Announcement Text */}
        <div className="flex flex-col justify-center h-full">
          <h2 className="text-lg font-bold text-black mb-4">Announcement 1</h2>
          <p className="text-black text-md mb-4">
            Join a vibrant community of innovators, access state-of-the-art
            facilities, and connect with industry leaders. Our comprehensive
            programs prepare you for exciting opportunities.
          </p>
          <div className="border-t border-black mt-4"></div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
