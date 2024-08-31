import { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";
// import axios from "axios";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import EventsCard from "../components/Cards/EventCards/EventsCard";
import WorkshopCard from "../components/Cards/EventCards/WorkshopCard";
import SeminarCard from "../components/Cards/EventCards/SeminarCard";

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
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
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

      <h1 className="bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[45px] top-[95px] lg:left-[50px] left-[35px] roboto-flex tracking-tighter z-[0]">
        EVENTS
      </h1>
      <h1 className="bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] lg:text-[12rem] font-extrabold opacity-50 absolute top-[106rem] lg:top-[900px] lg:left-[40px] roboto-flex tracking-tighter z-[0]">
        WORKSHOP
      </h1>
      <h1 className="bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[1750px] top-[212rem] lg:left-[50px] left-[32px] roboto-flex tracking-tighter z-[0]">
        SEMINARS
      </h1>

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
      <main className="container mx-auto mt-12 lg:p-0 p-2">
        {/*---------------------------------------------------------------- Events Section------------------------------------------------------ */}
        {/*------------------------------------------------------------------------------------------------------------------------------------- */}

        <section className="lg:mt-[120px] z-10" id="event">
          <h1 className="relative text-[45px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-50px] lg:ml-[60px] ml-[25px] z-10 leading-[100px] flex lg:justify-start">
            EVENTS
          </h1>

          {/* --------------------- Left Arrow-------------------------- */}
          {/* <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[600px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          {/* -------------------- right Arrow ------------------------ */}
          {/* <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[600px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          <div className="w-fit bg-gradient-to-r from-pink-200 to-blue-200 lg:p-12 rounded-[40px] shadow-lg ">
            <div className="flex lg:mt-[-40px] mt-2 text-xl space-x-2 lg:space-x-10 justify-center lg:justify-end text-[#3E3F4E] outfit">
              <div className="mt-3">
                <button className=" px-4 py-2 rounded-full bg-transparent">
                  Ongoing
                </button>
                <button className=" px-4 py-2 rounded-full bg-transparent">
                  Past
                </button>
                <button className=" px-4 py-2 rounded-full bg-transparent">
                  Upcoming
                </button>
              </div>
            </div>
            {/* ------------------------------------------Event Card --------------------------------------------*/}
            <div className="flex justify-center space-x-4 lg:mt-8 ">
              <EventsCard />
            </div>
          </div>
        </section>

        {/*-------------------------------------------------------------- Workshop Section ---------------------------------------------------- */}
        {/*----------------------------------------------------------------------------------------------------------------------------------- */}
        <section className="mt-[120px]" id="workshop">
          <h1 className="relative text-[40px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-35px] ml-[25px] lg:mb-[-57px] lg:ml-[60px] z-10 flex">
            WORKSHOP
          </h1>
          {/* Left Arrow */}
          {/* <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          {/* Right Arrow */}
          {/* <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          <div className=" bg-gradient-to-r from-pink-200 to-blue-200 p-12 rounded-[40px] shadow-xl ">
            <div className="  flex lg:mt-[-40px]  text-xl space-x-2 lg:space-x-10 justify-center lg:justify-end text-[#3E3F4E] outfit">
              <button className="px-4 py-2 rounded-full bg-transparent">
                Ongoing
              </button>
              <button className="px-4 py-2 rounded-full bg-transparent">
                Past
              </button>
              <button className="px-4 py-2 rounded-full bg-transparent">
                Upcoming
              </button>
            </div>
            {/* ------------------------------------------Event Card --------------------------------------------*/}
            <div className="flex justify-center space-x-4 mt-8">
              <WorkshopCard />
            </div>
          </div>
        </section>
        {/*------------------------------------------------------------ Seminars Section-----------------------------------------------*/}
        {/*----------------------------------------------------------------------------------------------------------------------------*/}
        <section className="mt-[120px]" id="workshop">
          <h1 className="relative text-[45px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-30px] lg:mb-[-57px] ml-[25px] lg:ml-[60px] z-10">
            SEMINARS
          </h1>
          {/* Left Arrow */}
          {/* <img
            src="/elefarr.png"
            alt="Left Arrow"
            className="absolute left-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          {/* Right Arrow */}
          {/* <img
            src="/erigarr.png"
            alt="Right Arrow"
            className="absolute right-5 top-[1450px] transform -translate-y-1/2 w-12 h-12 z-10"
          /> */}
          <div className=" bg-gradient-to-r from-pink-200 to-blue-200 p-12 rounded-[40px] shadow-xl ">
            <div className="  flex lg:mt-[-40px]  text-xl space-x-2 lg:space-x-10 justify-center lg:justify-end text-[#3E3F4E] outfit">
              <button className="px-4 py-2 rounded-full bg-transparent">
                Ongoing
              </button>
              <button className="px-4 py-2 rounded-full bg-transparent">
                Past
              </button>
              <button className="px-4 py-2 rounded-full bg-transparent">
                Upcoming
              </button>
            </div>
            {/* ------------------------------------------Event Card --------------------------------------------*/}
            <div className="flex justify-center space-x-4 mt-8">
              <SeminarCard />
            </div>
          </div>
        </section>
        <section className="mt-[150px]">
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Events;
