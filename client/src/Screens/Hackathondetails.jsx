import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import axios from "axios";

const Hackathondetails = () => {
  const [teamDetails, setTeamDetails] = useState({
    teamName: "",
    members: [],
    teamCode: "",
    hackathonId: "",
    teamSize: 0,
    category: "",
    teamLeaderId: "",
  });
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [pptLink, setPptLink] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchTeamDetails = async () => {
      try {
        let response;
        if (location.state?.teamCode) {
          setIsJoining(true);
          response = await axios.get(`http://localhost:3000/api/get-team-by-code/${location.state.teamCode}`);
        } else {
          response = await axios.get(`http://localhost:3000/api/get-team/${localStorage.getItem('userId')}`);
        }
        setTeamDetails(response.data);
      } catch (error) {
        console.error("Error fetching team details", error);
      }
    };

    fetchTeamDetails();
  }, [location.state]);

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/join-team', {
        teamCode: teamDetails.teamCode,
        ...newMember
      });
      if (response.status === 200) {
        setTeamDetails(prevState => ({
          ...prevState,
          members: [...prevState.members, response.data]
        }));
        setNewMember({ name: "", email: "", phone: "" });
        setIsJoining(false);
      }
    } catch (error) {
      console.error("Error adding member:", error.response?.data?.message || "Please try again.");
    }
  };

  const handleTeamRegister = async () => {
    if (teamDetails.members.length < teamDetails.teamSize) {
      alert("All team members must join before registering.");
      return;
    }
    if (!pptLink) {
      alert("Please provide a PPT link before registering.");
      return;
    }
    try {
      const response = await axios.post('http://localhost:3000/api/register-team', {
        teamId: teamDetails.teamId,
        pptLink
      });
      if (response.status === 200) {
        alert("Team Registered Successfully");
        navigate('/Dashboard');
      }
    } catch (error) {
      console.error("Failed to register team:", error);
      alert("Registration failed, please try again.");
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(teamDetails.teamCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
    
      
      <main className="container mx-auto mt-12 lg:p-0 p-2">
        <section className="flex flex-col lg:flex-row min-h-screen w-full lg:justify-center items-center px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 md:space-y-8 lg:space-y-0">
          <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md left-div">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] z-30">
              TEAM DETAILS
            </h1>
            <div className="mt-6 px-10 text-[#4C5661]">
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Team Name</label>
                <input type="text" value={teamDetails.teamName} disabled className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Hackathon ID</label>
                <input type="text" value={teamDetails.hackathonId} disabled className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Team Size</label>
                <input type="text" value={teamDetails.teamSize} disabled className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Category</label>
                <input type="text" value={teamDetails.category} disabled className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Invite Code</label>
                <div className="flex">
                  <input type="text" value={teamDetails.teamCode} disabled className="w-full lg:w-[300px] px-4 py-2 bg-gray-200 rounded-l-md" />
                  <button onClick={handleCopyCode} className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition">
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">Team Members</label>
                <ul>
                  {teamDetails.members.map((member, index) => (
                    <li key={index} className="mb-2">
                      {member.name} ({member.role}) - {member.email}
                    </li>
                  ))}
                </ul>
              </div>
              {teamDetails.members.length === teamDetails.teamSize && (
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat">PPT Link</label>
                  <textarea 
                    value={pptLink}
                    onChange={(e) => setPptLink(e.target.value)}
                    className="w-full lg:w-[400px] px-4 py-2 border rounded-md"
                    placeholder="Enter your PPT link here"
                  />
                </div>
              )}
              <div className="mt-8">
                <button 
                  onClick={handleTeamRegister} 
                  disabled={teamDetails.members.length < teamDetails.teamSize || !pptLink}
                  className={`w-full lg:w-[400px] p-3 text-white font-bold rounded-md transition ${
                    teamDetails.members.length === teamDetails.teamSize && pptLink
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  Register Team
                </button>
              </div>
            </div>
          </div>
          
          {isJoining && teamDetails.members.length < teamDetails.teamSize        && (
            <div className="right-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md right-div mt-8 lg:mt-0">
              <h2 className="text-3xl font-bold text-[#3E3F4E] mb-6">Join Team</h2>
              <form onSubmit={handleAddMember} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2 montserrat">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 montserrat">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 montserrat">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <button type="submit" className="w-full p-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition">
                  Join Team
                </button>
              </form>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hackathondetails;