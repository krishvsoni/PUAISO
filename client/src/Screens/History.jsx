import React, { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import HistoryCard from "../components/Cards/HistoryCards/HistoryCard";

const History = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false); // State to manage profile pop-up visibility
  const toggleProfilePopup = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const [isNotificationOpen, setIsNotificationOpen] = useState(false); // State to manage notification pop-up visibility
  const toggleNotificationPopup = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false); // State to manage announcement pop-up visibility
  const toggleAnnouncementsPopup = () => {
    setIsAnnouncementsOpen(!isAnnouncementsOpen);
  };

  const [isVisible, setIsVisible] = useState(false);

  // Show or hide the button based on scroll position
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };
  // Scroll to top of the page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Smooth scrolling
    });
  };
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5 p-0">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img
            src="/gototop.png" // Update the path according to where your image is stored
            alt="Go to top"
            className="w-6 h-6"
          />
        </button>
      )}
      <DashHeader
        toggleAnnouncementsPopup={toggleAnnouncementsPopup}
        toggleNotificationPopup={toggleNotificationPopup}
        toggleProfilePopup={toggleProfilePopup}
        isProfileOpen={isProfileOpen}
        isNotificationOpen={isNotificationOpen}
        isAnnouncementsOpen={isAnnouncementsOpen}
        Profile={Profile}
        Notification={Notification}
        Announcements={Announcements}
      />

      <h1 className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent text-[4rem] lg:text-[12rem] font-extrabold roboto-flex opacity-50 absolute top-[184px] lg:top-[85px] left-[45px] lg:left-[80px]">
        HISTORY
      </h1>
      {/* Render the Profile pop-up if isProfileOpen is true */}
      {isProfileOpen && <Profile closePopup={toggleProfilePopup} />}
      {/* Render the Notification pop-up if isNotificationOpen is true */}
      {isNotificationOpen && (
        <Notification closePopup={toggleNotificationPopup} />
      )}
      {/* Render the Announcements pop-up if isNotificationOpen is true */}
      {isAnnouncementsOpen && (
        <Announcements closePopup={toggleAnnouncementsPopup} />
      )}
      <main className="container mx-auto px-2 lg:px-6 z-10 lg:p-0 p-5">
        {/* History Section */}
        <section className="mt-[120px] z-10">
          <h1 className="relative text-[55px] lg:text-[90px] font-bold text-[#3E3F4E] outfit lg:mb-[1px] mb-[-27px] ml-[25px] lg:ml-[90px] z-10">
            HISTORY
          </h1>

          {/* Big rectangle */}
          <div
            className="relative bg-gradient-to-r from-purple-400 to-blue-200 p-6 rounded-[40px] shadow-xl z-4 max-h-[600px] overflow-y-auto"
            style={{
              scrollbarWidth: "thin" /* For Firefox */,
              scrollbarColor: "#4b7bec transparent" /* For Firefox */,
            }}
          >
            <style jsx>{`
              .relative::-webkit-scrollbar {
                width: 12px;
              }

              .relative::-webkit-scrollbar-track {
                background-color: transparent;
              }

              .relative::-webkit-scrollbar-thumb {
                background-color: #4b7bec;
                border-radius: 10px;
              }

              .relative::-webkit-scrollbar-thumb:hover {
                background-color: #3867d6;
              }
            `}</style>
            <div className="space-y-4 lg:space-y-8">
              <HistoryCard />
            </div>
          </div>
        </section>
        <section className="mt-[150px]">
          {/* Footer Design */}
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default History;
