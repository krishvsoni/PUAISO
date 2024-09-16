import { useState, useEffect, useRef } from "react";
import { useLocation } from 'react-router-dom';
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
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

  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const EvesectionRef = useRef(null);
  const EvecarsectionRef = useRef(null);
  const WorsectionRef = useRef(null);
  const WorcarsectionRef = useRef(null);
  const SemsectionRef = useRef(null);
  const SemcarsectionRef = useRef(null);
  const FOOsectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );
    const EvesectionElement = EvesectionRef.current;
    const EvecarsectionElement = EvecarsectionRef.current;
    const WorsectionElement = WorsectionRef.current;
    const WorcarsectionElement = WorcarsectionRef.current;
    const SemsectionElement = SemsectionRef.current;
    const SemcarsectionElement = SemcarsectionRef.current;
    const FOOsectionElement = FOOsectionRef.current;
    if (EvesectionElement) {
      observer.observe(EvesectionElement);
    }
    if (EvecarsectionElement) {
      observer.observe(EvecarsectionElement);
    }
    if (WorsectionElement) {
      observer.observe(WorsectionElement);
    }
    if (WorcarsectionElement) {
      observer.observe(WorcarsectionElement);
    }
    if (SemsectionElement) {
      observer.observe(SemsectionElement);
    }
    if (SemcarsectionElement) {
      observer.observe(SemcarsectionElement);
    }
    if (FOOsectionElement) {
      observer.observe(FOOsectionElement);
    }
    return () => {
      if (EvesectionElement) {
        observer.unobserve(EvesectionElement);
      }
      if (EvecarsectionElement) {
        observer.unobserve(EvecarsectionElement);
      }
      if (WorsectionElement) {
        observer.unobserve(WorsectionElement);
      }
      if (WorcarsectionElement) {
        observer.unobserve(WorcarsectionElement);
      }
      if (SemsectionElement) {
        observer.unobserve(SemsectionElement);
      }
      if (SemcarsectionElement) {
        observer.unobserve(SemcarsectionElement);
      }
      if (FOOsectionElement) {
        observer.unobserve(FOOsectionElement);
      }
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

      <h1 ref={EvesectionRef} className="popup bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[45px] top-[95px] md:top-[70px] lg:left-[50px] left-[35px] roboto-flex tracking-tighter z-[0]">
        EVENTS
      </h1>
      <h1 ref={WorsectionRef} className="popup bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute top-[43rem] lg:top-[880px] md:top-[665px] lg:left-[40px] left-[22px] roboto-flex tracking-tighter z-[0]">
        WORKSHOP
      </h1>
      <h1 ref={SemsectionRef} className="popup bg-gradient-to-r from-pink-200 to-purple-300 bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[1650px] top-[80rem] md:top-[1220px] lg:left-[50px] left-[22px] roboto-flex tracking-tighter z-[0]">
        SEMINARS
      </h1>

      <style>
        {`\
  .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 0.50;
  transform: scale(1); /* Scale to full size */
}

        `}
      </style>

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

        <section ref={EvecarsectionRef} className="popup lg:mt-[120px] z-10" id="event">
          <h1 className="relative text-[45px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-50px] lg:ml-[60px] ml-[25px] z-30 leading-[100px] flex lg:justify-start">
            EVENTS
          </h1>

          <div className="relative w-full bg-gradient-to-r from-pink-200 to-blue-200 lg:p-12 rounded-[40px] shadow-lg" style={{
              scrollbarWidth: "thin" /* For Firefox */,
              scrollbarColor: "#ffffff transparent" /* For Firefox */,
            }}>
            {/* Sticky Button Container */}
            <div className="flex lg:mt-[-40px] mt-2 text-xl space-x-2 lg:space-x-10 justify-center lg:justify-end text-[#3E3F4E] outfit">
              <div className="mt-3">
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
            </div>
            <style>{`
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
                .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 1;
  transform: scale(1); /* Scale to full size */
}
            `}</style>
            {/* Event Cards with Horizontal Scroll */}
            <div className="overflow-x-auto w-full">
              <div className="flex space-x-4 lg:mt-8 lg:flex-nowrap lg:mb-0 mb-4">
                <EventsCard />
              </div>
            </div>
          </div>
        </section>

        {/*-------------------------------------------------------------- Workshop Section ---------------------------------------------------- */}
        {/*----------------------------------------------------------------------------------------------------------------------------------- */}
        <section ref={WorcarsectionRef} className="popup lg:mt-[120px] mt-10 z-10" id="workshop">
          <h1 className="relative text-[45px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-43px] ml-[25px] lg:mb-[-57px] lg:ml-[60px] z-30 flex">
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
          <div className="relative w-full bg-gradient-to-r from-pink-200 to-blue-200 lg:p-12 rounded-[40px] shadow-lg lg:mt-0 mt-4 lg:pt-16 pt-4" style={{
              scrollbarWidth: "thin" /* For Firefox */,
              scrollbarColor: "#ffffff transparent" /* For Firefox */,
            }}>
            {/* Sticky Button Container */}  
            <div className="  flex lg:mt-[-40px] lg:mb-0 mb-[-30px] text-xl space-x-2 lg:space-x-10 justify-center lg:justify-end text-[#3E3F4E] outfit">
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
            <style>{`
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
              .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 1;
  transform: scale(1); /* Scale to full size */
}
            `}</style>
            {/* Event Cards with Horizontal Scroll */}
            <div className="overflow-x-auto w-full">
            <div className="flex lg:flex-nowrap space-x-4 mt-8 lg:mb-0 mb-4">
              <WorkshopCard />
            </div>
            </div>
          </div>
        </section>
        {/*------------------------------------------------------------ Seminars Section-----------------------------------------------*/}
        {/*----------------------------------------------------------------------------------------------------------------------------*/}
        <section ref={SemcarsectionRef} className="popup lg:mt-[120px] mt-5 z-10" id="seminar">
          <h1 className="relative text-[45px] lg:text-[90px] font-bold text-[#3E3F4E] outfit mb-[-45px] lg:mb-[-57px] ml-[25px] lg:ml-[60px] z-30 leading-[100px] flex lg:justify-start">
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
          <div className="relative w-full bg-gradient-to-r from-pink-200 to-blue-200 lg:p-12 rounded-[40px] shadow-lg lg:pt-16 pt-4" style={{
              scrollbarWidth: "thin" /* For Firefox */,
              scrollbarColor: "#ffffff transparent" /* For Firefox */,
            }}>
            {/* Sticky Button Container */}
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
            <style>{`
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
                .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 1;
  transform: scale(1); /* Scale to full size */
}
            `}</style>
            {/* Event Cards with Horizontal Scroll */}
            <div className="overflow-x-auto w-full">
            <div className="flex lg:flex-nowrap space-x-4 mt-8 lg:mb-0 mb-4">
              <SeminarCard />
            </div>
            </div>
          </div>
        </section>
        <section ref={FOOsectionRef} className="fade-in-up mt-[150px]">
          <Footer />
          <style>
            {`
              /* Initial state for the section */
.fade-in-up {
  opacity: 0;
  transform: translateY(90px); /* Start below its final position */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* Fade in and slide up when in view */
.fade-in-up.show {
  opacity: 1;
  transform: translateY(0); /* Move to its final position */
}

            `}
          </style>
        </section>
      </main>
    </div>
  );
};

export default Events;