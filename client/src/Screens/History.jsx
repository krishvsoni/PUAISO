import React, { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";
import axios from "axios";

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
    <div className="bg-gradient-to-r from-purple-200 to-blue-100 min-h-screen p-5">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
        >
          <img
            src="/gototop.png" // Update the path according to where your image is stored
            alt="Go to top"
            className="w-6 h-6"
          />
        </button>
      )}

      <header className="flex justify-between items-center p-3 backdrop-blur-lg shadow-lg rounded-[30px] z-10">
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-3">
            <img src="logo.png" alt="PUAISO Logo" className="h-10" />
            <Link to="/dashboard">
              <p>PUAISO</p>
            </Link>
          </div>
          <nav className="flex space-x-8 text-gray-600">
            <Link to="/events#event">
              <a href="#" className="hover:text-black ml-[50px]">
                Event
              </a>
            </Link>
            <Link to="/events#workshop">
              <a href="#" className="hover:text-black">
                Workshop
              </a>
            </Link>
            <Link to="/events#seminar">
              <a href="#" className="hover:text-black">
                Seminar
              </a>
            </Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="pr-3" onClick={toggleAnnouncementsPopup}>
            {" "}
            {/* Toggle Announcements pop-up */}
            <img src="/announce.png" alt="announcement" className="w-8 h-8" />
          </a>
          <a href="#" className="pr-3" onClick={toggleNotificationPopup}>
            {" "}
            {/* Toggle notification pop-up */}
            <img src="/notify.png" alt="notification" className="w-8 h-8" />
          </a>
          <a href="#" className="pr-7" onClick={toggleProfilePopup}>
            {" "}
            {/* Toggle profile pop-up */}
            <img
              src="/profile.png"
              alt="profile"
              className="w-8 h-8 cursor-pointer"
            />
          </a>
        </div>
        <h1 className="bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent text-[12rem] font-bold opacity-50 absolute top-[39px] left-[80px] z-0">
          HISTORY
        </h1>
      </header>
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
      <main className="container mx-auto px-6 mt-12 z-10">
        {/* History Section */}
        <section className="mt-[120px] z-10">
          <h1 className="relative text-[90px] font-bold text-gray-800 mb-[-57px] ml-[100px] z-10">
            HISTORY
          </h1>

          {/* Big rectangle */}
          <div className="relative bg-gradient-to-r from-purple-400 to-blue-200 p-12 rounded-[40px] shadow-xl z-4">
            <div className="space-y-8">
              {/* Event 1 */}
              <div className="relative flex bg-blue-100 rounded-[80px] shadow-lg overflow-hidden">
                <img
                  src="/hevent1.png" // Replace with your actual image
                  alt="Event 1"
                  className="w-1/3 object-cover p-3"
                />
                <div className="w-2/3 p-6">
                  {/* Date and Location in Top Right */}
                  <div className="absolute top-[50px] right-[80px] flex flex-col items-end">
                    <span className="text-gray-400 text-sm">
                      23rd March 2024
                    </span>
                    <span className="text-gray-400 text-sm">
                      Central Auditorium
                    </span>
                  </div>

                  {/* Heading and Text */}
                  <div className="mt-[60px]">
                    {" "}
                    {/* Margin added to avoid overlap with date */}
                    <h2 className="text-[40px] font-bold text-gray-800 mb-2 text-left">
                      Event 1
                    </h2>
                    <p className="text-gray-600 mb-4 text-left">
                      We envision a world where AI and Web3 converge to create a
                      decentralized and intelligent ecosystem. We envision a
                      world where AI and Web3.
                    </p>
                  </div>
                  <div className="absolute bottom-[20px] right-[60px]">
                    <img
                      src="/hdownload.png" // Replace with your actual download icon image
                      alt="Download"
                      className="w-[50px] h-[50px] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Workshop 2 */}
              <div className="relative flex bg-blue-100 rounded-[80px] shadow-lg overflow-hidden">
                <img
                  src="/hworks1.png" // Replace with your actual image
                  alt="Workshop 1"
                  className="w-1/3 object-cover p-3"
                />
                <div className="w-2/3 p-6">
                  {/* Date and Location in Top Right */}
                  <div className="absolute top-[50px] right-[80px] flex flex-col items-end">
                    <span className="text-gray-400 text-sm">
                      23rd March 2024
                    </span>
                    <span className="text-gray-400 text-sm">
                      Central Auditorium
                    </span>
                  </div>

                  {/* Heading and Text */}
                  <div className="mt-[60px]">
                    {" "}
                    {/* Margin added to avoid overlap with date */}
                    <h2 className="text-[40px] font-bold text-gray-800 mb-2 text-left">
                      Workshop 1
                    </h2>
                    <p className="text-gray-600 mb-4 text-left">
                      We envision a world where AI and Web3 converge to create a
                      decentralized and intelligent ecosystem. We envision a
                      world where AI and Web3. We envision a world where AI and
                      Web3. We envision a world where AI and Web3, decentralized
                      and intelligent ecosystem. We envision a world where AI.
                    </p>
                  </div>
                  <div className="absolute bottom-[20px] right-[60px]">
                    <img
                      src="/hdownload.png" // Replace with your actual download icon image
                      alt="Download"
                      className="w-[50px] h-[50px] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Seminar 3 */}
              <div className="relative flex bg-blue-100 rounded-[80px] shadow-lg overflow-hidden">
                <img
                  src="/hseminar1.png" // Replace with your actual image
                  alt="/seminar 1"
                  className="w-1/3 object-cover p-3"
                />
                <div className="w-2/3 p-6">
                  {/* Date and Location in Top Right */}
                  <div className="absolute top-[50px] right-[80px] flex flex-col items-end">
                    <span className="text-gray-400 text-sm">
                      23rd March 2024
                    </span>
                    <span className="text-gray-400 text-sm">
                      Central Auditorium
                    </span>
                  </div>

                  {/* Heading and Text */}
                  <div className="mt-[60px]">
                    {" "}
                    {/* Margin added to avoid overlap with date */}
                    <h2 className="text-[40px] font-bold text-gray-800 mb-2 text-left">
                      Seminar 1
                    </h2>
                    <p className="text-gray-600 mb-4 text-left">
                      We envision a world where AI and Web3 converge to create a
                      decentralized and intelligent ecosystem. We envision a
                      world where AI and Web3.
                    </p>
                  </div>
                  <div className="absolute bottom-[20px] right-[60px]">
                    <img
                      src="/hdownload.png" // Replace with your actual download icon image
                      alt="Download"
                      className="w-[50px] h-[50px] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="mt-[150px]">
          {/* Footer Design */}
          <footer className="">
            <div className="flex flex-col md:flex-row justify-between bg-[#2F2F2F] text-white p-10 rounded-[30px]">
              {/* Left side */}
              <div className="flex flex-col space-y-7">
                <h1 className="font-bold text-2xl">PUAISO</h1>
                <div className="flex space-x-[60px]">
                  <nav className="space-y-7 text-gray-400 font-semibold">
                    <a href="#" className="block">
                      About Us
                    </a>
                    <a href="#" className="block">
                      Work with us
                    </a>
                    <a href="#" className="block">
                      Contact us
                    </a>
                  </nav>
                  <nav className="space-y-7 text-gray-400 font-semibold">
                    <a href="#" className="block">
                      Vision
                    </a>
                    <a href="#" className="block">
                      Mission
                    </a>
                  </nav>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex flex-col items-center mt-6 md:mt-[40px] mr-[260px]">
                <h1 className="font-bold text-xl mr-[125px]">Social Media</h1>
                <div className="flex space-x-4 mt-4 ">
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/facebook.png"
                      alt="Facebook"
                      className="h-full w-full"
                    />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img src="/twitter.png" alt="X" className="h-full w-full" />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/linkedin.png"
                      alt="LinkedIn"
                      className="h-full w-full"
                    />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/insta.png"
                      alt="Instagram"
                      className="h-full w-full"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* PUASIO Text */}
            <div className="flex justify-center mt-10">
              <img
                src="/PUAISO.png" // Replace with the actual path to your PUAISO image
                alt="PUAISO"
                className="h-auto w-[1350px]" // Adjust the height as needed
              />
            </div>

            {/* Bottom Links */}
            <div className="flex justify-between items-center mt-10 border-t border-gray-700 bg-[#2F2F2F] text-white p-8 rounded-[30px]">
              <p>Copyright©2024PUAISO</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:underline">
                  Term Of Use
                </a>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="hover:underline">
                  Licensing
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default History;
