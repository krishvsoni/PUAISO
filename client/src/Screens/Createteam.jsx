import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";
import { post } from "../utils/API";

const Createteam = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState(""); 
  const navigate = useNavigate();
  const location = useLocation();
  const uniqueID = localStorage.getItem('uniqueID');
  const { teamLeaderId, hackathonId } = location.state;

  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  const handleCreateTeam = async () => {
    try {
      const response = await post('http://localhost:3000/api/create-team', {
        teamName,
        teamLeaderId,
        hackathonId,
        teamSize,
        category,
      });

      if (response.status === 201) {
        const data = response.data;
        console.log('Team created successfully:', data);
       
        localStorage.setItem('teamCode', data.teamCode);
        navigate('/Hackathondetails', { 
          state: { 
            teamName,
            teamLeaderId,
            hackathonId,
            teamSize,
            category,
            teamCode: data.teamCode
          }
        });
      } else {
        throw new Error('Failed to create team');
      }
    } catch (error) {
      setError(error.message);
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
                  Team Leader ID
                </label>
                <input
                  type="text"
                  value={teamLeaderId}
                  readOnly
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Hackathon ID
                </label>
                <input
                  type="text"
                  value={hackathonId}
                  readOnly
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Size
                </label>
                <input
                  type="text"
                  value={teamSize}
                  onChange={(e) => {
                    setTeamSize(e.target.value);
                    setError(""); 
                  }}
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Category
                </label>
                <select
                  defaultValue=""
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setError("");
                  }}

                >
                  <option value="">Please select a category</option>
                  <option value="AI in Manufacturing">
                    AI in Manufacturing
                  </option>
                  <option value="AI in Healthcare">AI in Healthcare</option>
                  <option value="AI in Agriculture">AI in Agriculture</option>
                  <option value="AI in Military Service">
                    AI in Military Service
                  </option>
                  <option value="AI in Education">AI in Education</option>
                  <option value="AI in Retail and E-commerce">
                    AI in Retail and E-commerce
                  </option>
                  <option value="AI in Finance">AI in Finance</option>
                  <option value="AI in Transportation">
                    AI in Transportation
                  </option>
                  <option value="AI in Energy">AI in Energy</option>
                  <option value="AI in Smart Cities">AI in Smart Cities</option>
                  <option value="AI in Entertainment">
                    AI in Entertainment
                  </option>
                  <option value="AI in Environmental Monitoring">
                    AI in Environmental Monitoring
                  </option>
                  <option value="AI in Security">AI in Security</option>
                  <option value="AI in Customer Service">
                    AI in Customer Service
                  </option>
                  <option value="AI in Legal Services">
                    AI in Legal Services
                  </option>
                  <option value="AI in Astronomy">AI in Astronomy</option>
                  <option value="AI in Social Media">AI in Social Media</option>
                  <option value="AI in Robotics">AI in Robotics</option>
                </select>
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