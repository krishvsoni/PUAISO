import React, { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";
import axios from "axios";

const Events = () => {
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
    <div className="bg-gradient-to-r from-pink-50 to-blue-100 min-h-screen p-5">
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
        <h1 className="bg-gradient-to-r from-pink-100 to-purple-300 bg-clip-text text-transparent text-[12rem] font-bold opacity-50 absolute top-[65px] left-[50px] z-0">
          EVENTS
        </h1>
        <h1 className="bg-gradient-to-r from-pink-100 to-purple-300 bg-clip-text text-transparent text-[12rem] font-bold opacity-50 absolute top-[950px] left-[78px] z-0">
          WORKSHOP
        </h1>
        <h1 className="bg-gradient-to-r from-pink-100 to-purple-300 bg-clip-text text-transparent text-[12rem] font-bold opacity-50 absolute top-[1740px] left-[50px] z-0">
          SEMINAR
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
        {/* Events Section */}
        <section className="mt-[120px] z-10" id="event">
          <h1 className="relative text-[90px] font-bold text-gray-800 mb-[-57px] ml-[60px] z-10">
            EVENTS
          </h1>
          {/* Left Arrow */}
          <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[600px] transform -translate-y-1/2 w-12 h-12 z-10"
          />

          {/* Right Arrow */}
          <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[600px] transform -translate-y-1/2 w-12 h-12 z-10"
          />
          <div className="relative bg-gradient-to-r from-pink-100 to-blue-100 p-12 rounded-[40px] shadow-xl z-4">
            <div className="space-y-8">
              <div className="text-center">
                <div className="flex mt-[-40px] ml-[730px] text-xl space-x-10">
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Ongoing
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Past
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Upcoming
                  </button>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mt-8">
                {/* Event Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Event Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[60px] font-semibold">Event 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Event Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Event Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>

                {/* Event Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Event Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[60px] font-semibold">Event 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Event Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Event Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>
                {/* Event Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Event Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[60px] font-semibold">Event 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Event Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Event Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Workshop Section */}
        <section className="mt-[120px] z-10" id="workshop">
          <h1 className="relative text-[90px] font-bold text-gray-800 mb-[-57px] ml-[60px] z-10">
            WORKSHOP
          </h1>
          {/* Left Arrow */}
          <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          />

          {/* Right Arrow */}
          <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          />
          <div className="relative bg-gradient-to-r from-pink-100 to-blue-100 p-12 rounded-[40px] shadow-xl z-4">
            <div className="space-y-8">
              <div className="text-center">
                <div className="flex mt-[-40px] ml-[730px] text-xl space-x-10">
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Ongoing
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Past
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Upcoming
                  </button>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mt-8">
                {/* workshop Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* workshop Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[45px] font-semibold">Workshop 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* workshop Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* workshop Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>

                {/* workshop Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* workshop Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[45px] font-semibold">Workshop 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Workshop Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Workshop Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>
                {/* Workshop Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Workshop Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[45px] font-semibold">Workshop 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Workshop Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Workshop Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Event"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Seminars Section */}
        <section className="mt-[120px] z-10" id="seminar">
          <h1 className="relative text-[90px] font-bold text-gray-800 mb-[-57px] ml-[60px] z-10">
            SEMINAR
          </h1>
          {/* Left Arrow */}
          <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[2280px] transform -translate-y-1/2 w-12 h-12 z-10"
          />

          {/* Right Arrow */}
          <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[2280px] transform -translate-y-1/2 w-12 h-12 z-10"
          />
          <div className="relative bg-gradient-to-r from-pink-100 to-blue-100 p-12 rounded-[40px] shadow-xl z-4">
            <div className="space-y-8">
              <div className="text-center">
                <div className="flex mt-[-40px] ml-[730px] text-xl space-x-10">
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Ongoing
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Past
                  </button>
                  <button className="text-black px-4 py-2 rounded-full bg-transparent">
                    Upcoming
                  </button>
                </div>
              </div>

              <div className="flex justify-center space-x-4 mt-8">
                {/* Seminar Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Seminar Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[55px] font-semibold">Seminar 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Seminar Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Seminar Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Seminar"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>

                {/* Seminar Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Seminar Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[55px] font-semibold">Seminar 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Seminar Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Seminar Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Seminar"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
                  </div>
                </div>
                {/* Seminar Card */}
                <div className="bg-white rounded-[50px] shadow-md p-4 relative">
                  {/* Seminar Title and Date */}
                  <div className="flex justify-between items-start">
                    <h3 className="text-[55px] font-semibold">Seminar 1</h3>
                    <p className="text-gray-500 text-right mt-4 mr-2">
                      23rd March 2024
                      <br />
                      6:00pm IST
                    </p>
                  </div>

                  {/* Seminar Description */}
                  <p className="mt-[40px] text-gray-700">
                    We envision a world where AI and Web3 converge to create a
                    decentralized and intelligent ecosystem. We envision a world
                    where AI and Web3.
                  </p>

                  {/* Seminar Image and Register Button */}
                  <div className="relative mt-4">
                    <img
                      src="/Eevent.png"
                      alt="Seminar"
                      className="rounded-[30px] w-full"
                    />
                    <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[60px]">
                      Register
                    </button>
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

export default Events;
