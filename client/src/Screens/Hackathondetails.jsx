import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import axios from "axios";

const Hackathondetails = () => {
  const [teamDetails, setTeamDetails] = useState({
    teamName: '',
    teamSize: 0,
    problemStatement: '',
    ppt: ''
  });
  const [teamCode, setTeamCode] = useState('');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  
  useEffect(() => {
    const teamData = JSON.parse(localStorage.getItem('teamDetails')); // Assuming data saved in localStorage or passed via props/context
    if (teamData) {
      setTeamDetails(teamData);
      generateTeamCode();
    }
  }, []);

  // Generate a unique team code
  const generateTeamCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setTeamCode(code);
  };

  // Scroll visibility functionality
  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  
  const handleTeamRegister = async () => {
    try {
      const response = await axios.post('/api/register-team', {
        teamName: teamDetails.teamName,
        teamSize: teamDetails.teamSize,
        problemStatement: teamDetails.problemStatement,
        ppt: teamDetails.ppt,
        teamCode
      });
      if (response.status === 200) {
        alert("Team Registered Successfully");
        navigate('/some-other-page'); // Navigate to a different page after registration
      }
    } catch (error) {
      console.error("Failed to register team:", error);
      alert("Registration failed, please try again.");
    }
  };

  
  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img
            src="/gototop.png"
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
      {isProfileOpen && <Profile closePopup={toggleProfilePopup} />}
      {isNotificationOpen && (
        <Notification closePopup={toggleNotificationPopup} />
      )}
      {isAnnouncementsOpen && (
        <Announcements closePopup={toggleAnnouncementsPopup} />
      )}
      
      <main className="container mx-auto mt-12 lg:p-0 p-2">
        <section className="flex flex-col lg:flex-row min-h-screen w-full lg:justify-center items-center px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 md:space-y-8 lg:space-y-0">
          <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md left-div">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] z-30">
              TEAM DETAILS
            </h1>
            <div className="mt-6 px-10 text-[#4C5661]">
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Team Name
                </label>
                <input
                  type="text"
                  value={teamDetails.teamName}
                  disabled
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Team Size
                </label>
                <input
                  type="number"
                  value={teamDetails.teamSize}
                  disabled
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Problem Statement
                </label>
                <textarea
                  value={teamDetails.problemStatement}
                  disabled
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  PPT Link
                </label>
                <input
                  type="text"
                  value={teamDetails.ppt}
                  disabled
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Invite Code
                </label>
                <div className="flex items-center">
                  <input
                    type="text"
                    value={teamCode}
                    disabled
                    className="w-full lg:w-[300px] px-4 py-2 bg-gray-200 rounded-md"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(teamCode)}
                    className="ml-2 p-2 bg-blue-500 text-white rounded-lg"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={handleTeamRegister}
                  className="w-full lg:w-[400px] p-3 bg-green-600 text-white font-bold rounded-md hover:bg-green-700 transition"
                >
                  Register Team
                </button>
              </div>
            </div>
          </div>
          <div className="right-part w-full lg:w-[50%] md:w-[75%] lg:p-8 p-4 md:p-0 flex flex-col items-center justify-center right-div bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md">
            <div className="relative w-full h-64 mb-4 mt-4">
              <img
                src="/hackathonvideobg.png"
                alt="Background"
                className="w-full h-full object-cover rounded-[40px]"
              />
              <div className="absolute inset-0 flex items-center justify-center mt-16">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[70%] h-[300px] mt-11 rounded-lg"
                >
                  <source src="/hackathonvideo.mp4" type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hackathondetails;
