import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";

const Createteam = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [hackathonId, setHackathonId] = useState(""); // New state for hackathonId
  const [error, setError] = useState(""); 
  const navigate = useNavigate();

  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  const handleCreateTeam = async () => {
    if (!teamName || !hackathonId) {
      setError("All fields are required.");
      return;
    }

    const teamData = { teamName, hackathonId };
    
    try {
      const response = await fetch('/api/create-team', {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem('token')}` // Include JWT token
        },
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
        <section className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 space-y-6 lg:space-y-0">
          <div className="left-div w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px]">
              CREATE TEAM
            </h1>
            
            {error && <div className="text-red-500 text-center">{error}</div>}

            <div className="px-5 mt-[160px]">
              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your team name"
                  value={teamName}
                  onChange={(e) => {
                    setTeamName(e.target.value);
                    setError("");
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Hackathon ID
                </label>
                <input
                  type="text"
                  placeholder="Enter the hackathon ID"
                  value={hackathonId}
                  onChange={(e) => {
                    setHackathonId(e.target.value);
                    setError("");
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
              </div>
            </div>
          </div>
          <AIandML />
        </section>
      </main>
    </div>
  );
};

export default Createteam;