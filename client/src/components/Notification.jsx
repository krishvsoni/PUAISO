import React, {useState, useEffect} from "react";
import NotificationCard from "./Cards/NotificationCards/NotificationCard";

const Notification = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Notification Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-full md:w-[700px] lg:w-[800px] xl:w-[700px] sm:w-[300px] sm:h-[400px] block lg:p-8 p-2 border-2 border-white xl:right-[-240px] xl:top-[-60px] top-[-170px]">
        <div className="flex flex-col justify-around h-full">
          {/* Notification Item 1 */}
          <NotificationCard />
        </div>
      </div>
    </div>
  );
};

export default Notification;
