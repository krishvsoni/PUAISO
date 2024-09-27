import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";
import Footer from "../components/Footer";

const Jointeam = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [teamCode, setTeamCode] = useState(""); // State to store teamCode input
  const navigate = useNavigate(); // To navigate to hackathondetails.jsx

  
  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

 
  const handleJoinTeam = () => {
    if (teamCode) {
      
      navigate("/hackathondetails", { state: { teamCode } }); // Passing teamCode as state
    } else {
      alert("Please enter a valid team code.");
    }
  };

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
      {isVisible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img src="/gototop.png" alt="Go to top" className="w-6 h-6" />
        </button>
      )}

      <h1
        className="popup bg-white bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[45px] top-[45px] md:top-[70px] lg:left-[500px] left-[95px] roboto-flex tracking-normal z-[0]"
      >
        TEAM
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

<<<<<<< HEAD
      {isProfileOpen && <Profile closePopup={toggleProfilePopup} />}
      {isNotificationOpen && <Notification closePopup={toggleNotificationPopup} />}
      {isAnnouncementsOpen && <Announcements closePopup={toggleAnnouncementsPopup} />}

      <main className="container mx-auto mt-12 lg:p-0 p-2">
        <section className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 space-y-6 lg:space-y-0">
          <div className="left-div left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px] z-30 flex">
              JOIN TEAM
            </h1>

            {/* Back Button */}
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8">
              <Link to="/teamup">
                <button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                  <img src="/hackbackarrow.png" alt="Arrow" className="w-4 h-4 mr-2" />
=======
        <section
          ref={PRSfadeInRef}
          className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 space-y-6 lg:space-y-0"
        >
          <div className=" left-div left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px] flex">
              JOIN TEAM
            </h1>
            {/* Back Button with Arrow */}
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8 relative">
              <Link to="/teamup">
                <button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                  <img
                    src="/hackbackarrow.png"
                    alt="Arrow"
                    className="w-4 h-4 mr-2"
                  />
>>>>>>> 7da3ef8af34aae50882b255c518c5c33d1c94afc
                  Back
                </button>
              </Link>
            </div>

            {/* Muted Video Section */}
            <div className="relative w-full h-64 mb-4 mt-4 px-6">
              <img src="/hackathonvideobg.png" alt="Background" className="w-full h-[400px] object-cover rounded-[40px]" />
              <div className="absolute inset-0 flex items-center justify-center mt-16">
                <video autoPlay loop muted className="w-[70%] h-[300px] mt-11 rounded-lg">
                  <source src="/hackathonvideo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Team Code Input */}
            <div className="mt-[160px] px-5">
<<<<<<< HEAD
              <p className="text-[#8D8A8A] text-lg mb-4 montserrat px-4 text-justify">
                Enter the team code provided by your leader to join an existing team.
=======
              {/* Paragraph */}
              <p className="text-[#8D8A8A] text-sm md:text-base lg:text-lg mb-4 montserrat px-4 text-justify">
                When you submit your profile as part of a team, we take the
                strength of the entire team into consideration and not just the
                strength of individual profiles. Sometimes, the whole is greater
                than the sum of its parts.
>>>>>>> 7da3ef8af34aae50882b255c518c5c33d1c94afc
              </p>

              <div className="mb-6 px-4">
                <label htmlFor="team-code" className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Code
                </label>
                <input
                  id="team-code"
                  type="text"
                  placeholder="e.g. AS52JH56"
<<<<<<< HEAD
                  value={teamCode}
                  onChange={(e) => setTeamCode(e.target.value)}
=======
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl inter"
                />
              </div>

              {/* Join Button */}
              <div className="flex justify-center px-4">
                <button
                  onClick={handleJoinTeam}
                  className="lg:w-[650px] md:w-[470px] w-[280px] bg-[#78AAFA] text-white text-lg font-semibold py-3 px-8 rounded-2xl transition-all duration-300 ease-in-out mb-6 roboto-flex"
                >
                  Join a Team
                </button>
              </div>
            </div>
          </div>
          <AIandML />
<<<<<<< HEAD
=======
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
>>>>>>> 7da3ef8af34aae50882b255c518c5c33d1c94afc
        </section>
      </main>
    </div>
  );
};

export default Jointeam;
