import { useState, useEffect, useRef } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";

const Jointeam = () => {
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

  const TeamsectionRef = useRef(null);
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
    const TeamsectionElement = TeamsectionRef.current;
    const FOOsectionElement = FOOsectionRef.current;
    if (TeamsectionElement) {
      observer.observe(TeamsectionElement);
    }
    if (FOOsectionElement) {
      observer.observe(FOOsectionElement);
    }
    return () => {
      if (TeamsectionElement) {
        observer.unobserve(TeamsectionElement);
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
      <h1
        ref={TeamsectionRef}
        className="popup bg-white bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[45px] top-[45px] md:top-[70px] lg:left-[500px] left-[95px] roboto-flex tracking-normal z-[0]"
      >
        TEAMS
      </h1>
      <style>
        {`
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
        <section className="flex flex-col lg:flex-row min-h-screen w-full lg:justify-center items-center px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8">
          <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px] z-30 flex">
              JOIN TEAM
            </h1>
            {/* Back Button with Arrow */}
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-6 md:pr-6 pr-5">
              <button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                <img
                  src="/hackbackarrow.png"
                  alt="Arrow"
                  className="w-4 h-4 mr-2"
                />
                Back
              </button>
            </div>
            {/* Muted Video Section */}
            <div className="relative w-full h-64 mb-4 mt-4 px-6">
              {/* Background Image */}
              <img
                src="/hackathonvideobg.png"
                alt="Background"
                className="w-full h-[400px] object-cover rounded-[40px]"
              />
              {/* Video in the Center */}
              <div className="absolute inset-0 flex items-center justify-center mt-16">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[70%] h-[300px] mt-11 rounded-lg"
                >
                  <source src="/hackathonvideo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
            {/* New Section: Team Code Input and Button */}
            <div className="mt-[160px] px-5">
              {/* Paragraph */}
              <p className="text-[#3E3F4E] text-lg mb-4 montserrat px-4 text-justify">
                When you submit your profile as part of a team, we take the
                strength of the entire team into consideration and not just the
                strength of individual profiles. Sometimes, the whole is greater
                than the sum of its parts.
              </p>

              {/* Team Code Section */}
              <div className="mb-6 px-4">
                <label
                  htmlFor="team-code"
                  className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat"
                >
                  Team Code
                </label>
                <input
                  id="team-code"
                  type="text"
                  placeholder="e.g. AS52JH56"
                  disabled
                  className="w-full p-3 text-gray-400 bg-gray-100 border border-gray-300 rounded-2xl inter"
                />
              </div>

              {/* Join Button */}
              <div className="flex justify-center px-4">
                <button className=" w-full bg-[#78AAFA] text-white text-lg font-semibold py-3 px-8 rounded-2xl  transition-all duration-300 ease-in-out mb-6 inter">
                  Join a Team
                </button>
              </div>
            </div>
          </div>
          <div className="right-part w-full lg:w-[50%] md:w-[75%] lg:p-8 p-4 md:p-0 flex flex-col items-center justify-center right-div md:pt-10 lg:pt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md">
            <div className="right-part w-full lg:w-[50%] md:w-[75%] lg:p-8 p-4 md:p-0 flex flex-col items-center justify-center right-div md:pt-10 lg:pt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md">
              {/* <!-- Image Div --> */}
              <div className="image-container mb-4">
                <img
                  src="/hackathonimg.png"
                  alt="Event Image"
                  className="w-full rounded-t-[40px]"
                />
              </div>

              {/* <!-- Title and Profile Photos --> */}
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold mb-2">AI and ML Hackathon</h1>
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <img
                    src="/profile1.png"
                    alt="Profile 1"
                    className="w-8 h-8 rounded-full"
                  />
                  <img
                    src="/profile2.png"
                    alt="Profile 2"
                    className="w-8 h-8 rounded-full"
                  />
                  <img
                    src="/profile3.png"
                    alt="Profile 3"
                    className="w-8 h-8 rounded-full"
                  />
                </div>
                <p className="text-gray-600">
                  Hosted by Hetashree and 2 others
                </p>
              </div>

              {/* <!-- Date and Venue Info Div --> */}
              <div className="flex flex-col sm:flex-row sm:justify-between w-full mb-6">
                {/* <!-- Date Div --> */}
                <div className="flex items-center mb-4 sm:mb-0 sm:mr-4">
                  <img
                    src="/time.png"
                    alt="Calendar Icon"
                    className="w-8 h-8 mr-2"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">23rd March 2024</h2>
                    <p>10:00 AM - 3:00 PM GMT+5:30</p>
                  </div>
                </div>

                {/* <!-- Venue Div --> */}
                <div className="flex items-center">
                  <img
                    src="/location.png"
                    alt="Location Icon"
                    className="w-8 h-8 mr-2"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">PIET Campus</h2>
                    <p>L-404, CV Raman Building</p>
                  </div>
                </div>
              </div>

              {/* <!-- About Section --> */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">About</h2>
                <p>
                  We envision a world where AI and Web3 converge to create a
                  decentralized and intelligent ecosystem. We envision a world
                  where AI and Web3...
                </p>
              </div>

              {/* <!-- Hackathon Details Section --> */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Hackathon Details</h2>
                <p>
                  Venue - Parul University - 109-Seminar Hall, CV Raman
                  building, Parul University
                </p>
                <ul className="list-disc pl-5">
                  <li>10:00 AM - Arrival</li>
                  <li>10:30 AM - Opening</li>
                  <li>11:00 AM - Introduction to Web3 & The Graph Workshop</li>
                  <li>12:15 PM - Lunch</li>
                  <li>1:15 PM - Workshop on "Full Stack" DApp Development</li>
                </ul>
              </div>

              {/* <!-- Venue and Necessities Section --> */}
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-2">Venue & Necessities</h2>
                <p>GM Builders! 🎉</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Jointeam;
