import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";
import Footer from "../components/Footer";

const Createteam = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [problemStatement, setProblemStatement] = useState("");
  const [ppt, setPpt] = useState("");
  const [error, setError] = useState(""); 
  const navigate = useNavigate();
  const uniqueID = localStorage.getItem('uniqueID');

  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  const handleCreateTeam = async () => {
    // Basic validation
    if (!teamName || !teamSize || !problemStatement || !ppt) {
      setError("All fields are required.");
      return;
    }
    if (teamSize < 1 || teamSize > 4) {
      setError("Team size must be between 1 and 4.");
      return;
    }

    const teamData = { teamName, teamSize, problemStatement, ppt, uniqueID };
    
    try {
      const response = await fetch('/api/create-team', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teamData),
      });
      
      const data = await response.json();
      if (response.ok) {
      
        navigate("/hackathondetails", { state: { teamData: data } });
      } else {
        setError(data.message || "Failed to create team.");
        console.error("Failed to create team:", data.message);
      }
    } catch (error) {
      setError("An error occurred. Please try again.");
      console.error("Error:", error);
    }
  };

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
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
      
      <main className="container mx-auto mt-12 lg:p-0 p-2">
<<<<<<< HEAD
        <section className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 space-y-6 lg:space-y-0">
          <div className="left-div w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px]">
              CREATE TEAM
            </h1>
            
            {error && <div className="text-red-500 text-center">{error}</div>} {/* Display error message */}
=======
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
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px] flex">
              CREATE TEAM
            </h1>
            {/* Back Button with Arrow */}
<<<<<<< HEAD
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8 relative">
              <Link to="/teamup"><button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                <img
                  src="/hackbackarrow.png"
                  alt="Arrow"
                  className="w-4 h-4 mr-2"
                />
                Back
              </button>
=======
            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8 ">
              <Link to="/teamup">
                <button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                  <img
                    src="/hackbackarrow.png"
                    alt="Arrow"
                    className="w-4 h-4 mr-2"
                  />
                  Back
                </button>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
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
>>>>>>> 7da3ef8af34aae50882b255c518c5c33d1c94afc

            <div className="px-5 mt-[160px]">
              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Name
                </label>
                <input
                  type="text"
<<<<<<< HEAD
                  placeholder="Awesome Team Name"
                  value={teamName}
                  onChange={(e) => {
                    setTeamName(e.target.value);
                    setError(""); // Reset error when input changes
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Size
                </label>
                <input
                  type="number"
                  placeholder="1-4"
                  value={teamSize}
                  onChange={(e) => {
                    setTeamSize(e.target.value);
                    setError(""); // Reset error when input changes
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Problem Statement
                </label>
                <input
                  type="text"
                  placeholder="Unique PS"
                  value={problemStatement}
                  onChange={(e) => {
                    setProblemStatement(e.target.value);
                    setError(""); // Reset error when input changes
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  PPT Link
                </label>
                <input
                  type="url"
                  placeholder="YOUR LINK"
                  value={ppt}
                  onChange={(e) => {
                    setPpt(e.target.value);
                    setError(""); // Reset error when input changes
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleCreateTeam}
                  className="lg:w-[650px] md:w-[470px] w-[280px] bg-[#29292B] text-white text-lg font-semibold py-3 px-8 rounded-2xl"
                >
                  Create a Team
                </button>
=======
                  placeholder="_bits_init_"
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl inter"
                />
              </div>

              {/* Team Size Section */}
              <div className="mb-6 px-4">
                <label
                  htmlFor="team-size"
                  className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat"
                >
                  Team Size
                </label>
                <input
                  id="team-size"
                  type="number"
                  min="1"
                  max="5"
                  placeholder="Enter team size"
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl inter"
                />
                <p className="text-sm text-right text-[#4C5661] mt-2">
                  1-5 team members
                </p>
              </div>

              {/* Create Button */}
              <div className="flex justify-center px-4">
                <Link to="/hackathondetails">
                  <button className=" lg:w-[650px] md:w-[470px] w-[280px] bg-[#29292B] text-white text-lg font-semibold py-3 px-8 rounded-2xl transition-all duration-300 ease-in-out mb-6 inter">
                    Create a Team
                  </button>
                </Link>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
              </div>
            </div>
          </div>
          <AIandML />
<<<<<<< HEAD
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
=======
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
        </section>
      </main>
    </div>
  );
};

export default Createteam;
