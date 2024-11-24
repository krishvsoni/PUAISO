/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link, useNavigate } from "react-router-dom";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";
import Footer from "../components/Footer";
import { get } from "../utils/API";
// import { set } from "mongoose";

const Teamup = () => {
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
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [teamDetails, setTeamDetails] = useState(null);

  const navigate = useNavigate();

  const generateRandomAlphanumericString = (length) => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return result;
  };

  const handleCreateTeamClick = async () => {
    // const teamLeaderId = generateRandomAlphanumericString(8);

    try {
      const response = await get("/api/profile");
      const { uniqueID } = response.data;

      navigate("/createteam", {
        state: { teamLeaderId: uniqueID },
      });
    } catch (error) {
      console.error("Error Fetching User data:", error);
    }
  };


  useEffect(() => {
    const fetchApplicationStatus = async () => {
      try {
        const response = await get("/api/profile/profileDetails");
        console.log("hc " + response);
        
        const { applicationStatus, teamDetails } = response.data;
        setApplicationStatus(applicationStatus);
        setTeamDetails(teamDetails);

      } catch (error) {
        console.error("Error fetching application status:", error);
      }
    };

    fetchApplicationStatus();
  }, []);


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

  const PRSfadeInRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetClass = entry.target.classList;
            if (targetClass.contains("left-div")) {
              targetClass.add("slide-in-left");
            } else if (targetClass.contains("right-div")) {
              targetClass.add("slide-in-right");
            }
          }
        });
      },
      { threshold: 0.1 }
    );
    const PRSfadeInElement = PRSfadeInRef.current;
    if (PRSfadeInElement) {
      const leftDiv = PRSfadeInElement.querySelector(".left-div");
      const rightDiv = PRSfadeInElement.querySelector(".right-div");

      if (leftDiv) observer.observe(leftDiv);
      if (rightDiv) observer.observe(rightDiv);
    }
    return () => {
      if (PRSfadeInElement) {
        const leftDiv = PRSfadeInElement.querySelector(".left-div");
        const rightDiv = PRSfadeInElement.querySelector(".right-div");

        if (leftDiv) observer.unobserve(leftDiv);
        if (rightDiv) observer.unobserve(rightDiv);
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
        TEAM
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
        <style>
          {`
            /* Initial state for both divs */
            .left-div, .right-div {
              opacity: 0;
              transform: translateX(0); /* Default no movement */
              transition: opacity 1s ease-out, transform 1s ease-out;
            }
            
            /* Left div slides in from left */
            .left-div.slide-in-left {
              opacity: 1;
              transform: translateX(0); /* Move back to its original position */
            }
            
            .left-div {
              transform: translateX(-90px); /* Start slightly off the left side */
            }
            
            /* Right div slides in from right */
            .right-div.slide-in-right {
              opacity: 1;
              transform: translateX(0); /* Move back to its original position */
            }
            
            .right-div {
              transform: translateX(90px); /* Start slightly off the right side */
            }
          `}
        </style>

        <section
          ref={PRSfadeInRef}
          className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 space-y-6 lg:space-y-0"
        >
          <div className=" left-div left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px]F flex">
              TEAM UP
            </h1>
            {/* Back Button with Arrow */}
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8 relative">
              <Link to="/dashboard">
                <button className="flex items-center lg:text-2xl text-[#4C5661] inter relative transition-transform duration-300 ease-in-out hover:scale-110">
                  <img
                    src="/hackbackarrow.png"
                    alt="Arrow"
                    className="w-4 h-4 mr-2"
                  />
                  Back
                </button>
              </Link>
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
              <p className="text-[#8D8A8A] text-sm md:text-base lg:text-lg mb-4 montserrat px-4 text-justify">
                When you submit your profile as part of a team, we take the
                strength of the entire team into consideration and not just the
                strength of individual profiles. Sometimes, the whole is greater
                than the sum of its parts.
              </p>

              {applicationStatus === "under review" && (
                <div className="text-center text-lg font-semibold mb-6 text-red-500">
                  Your application is under review.
                </div>
              )}

              {teamDetails && (
                <div className="text-center text-lg font-semibold mb-6 text-green-500">
                  Your team is registered for the hackathon and it is being reviewed.
                  <div>Team ID: {teamDetails.teamId}</div>
                  <div>Hackathon ID: {teamDetails.hackathonId}</div>
                  <div>Role: {teamDetails.role}</div>
                </div>
              )}

              {/* Join Button */}
              {!teamDetails && (

              <div className="flex justify-center px-4 flex-col items-center">
                <Link to="/jointeam" className="w-full">
                  {" "}
                  {/* Make Link full width */}
                  <button className="w-full bg-[#78AAFA] text-white text-lg font-semibold py-3 rounded-2xl mb-1 roboto-flex  relative inline-block transition-transform duration-300 ease-in-out hover:scale-105">
                    Join a Team
                  </button>
                </Link>

                <div className="text-center my-4 text-lg font-semibold mb-6">
                  OR
                </div>

                <button
                  className="w-full bg-[#29292B] text-white text-lg font-semibold py-3 rounded-2xl mb-6 roboto-flex  relative inline-block transition-transform duration-300 ease-in-out hover:scale-105"
                  onClick={handleCreateTeamClick}
                >
                  Create a Team
                </button>
              </div>
              )}
            </div>
          </div>
          <AIandML />
        </section>
        <section ref={FOOsectionRef} className="fade-in-up mt-[150px]">
          {/* Footer Design */}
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

export default Teamup;
