/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation, Link, useParams } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import { del, get, post } from "../utils/API";
import { handleAddMember, handleDeleteTeam, handleLeaveTeam, handleRemoveMember, handleTeamRegister, isParticipantInTeam } from "../utils/hackathonFunction";
 
const Hackathondetails = () => {
  const location = useLocation();
  const { teamLeaderId } = useParams();
  const [teamDetails, setTeamDetails] = useState({
    teamName: "",
    teamCode: "",
    // hackathonId: "",
    teamSize: 0,
    category: "",
    teamLeaderId: "",
    members: [],
  });
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    uniqueID: "",
  });
  const [pptLink, setPptLink] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false); // New loading state for form submission
  const [isTeamReady, setIsTeamReady] = useState(false); // For controlling button visibility
  const [isRegistering, setIsRegistering] = useState(false); // For disabling the button and showing "Registering..."

  const toggleJoining = () => setIsJoining(!isJoining);

  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () =>
    setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () =>
    setIsAnnouncementsOpen(!isAnnouncementsOpen);


  useEffect(() => {
    const fetchTeamDetails = async () => {
      try {
        const response = await get(`/api/team-details-by-leader/${teamLeaderId}`);
        if (response.status === 200) {
          setTeamDetails(response.data);
        } else {
          console.error("Failed to fetch team details:", response.data.message);
        }
      } catch (error) {
        console.error("Error fetching team details:", error);
      }
    };

    fetchTeamDetails();

    const uniqueID = localStorage.getItem("uniqueID");
    if(uniqueID){
      setNewMember((prevState) => ({
        ...prevState,
        uniqueID,
      }));
    }
  }, [teamLeaderId]);

  useEffect(() => {
    // Check if the team size requirement is met
    if (teamDetails.members.length === teamDetails.teamSize) {
      setIsTeamReady(true);
    } else {
      setIsTeamReady(false);
    }
  }, [teamDetails.members, teamDetails.teamSize]); // This effect will re-check the condition whenever team members or size change


  const handleCopyCode = () => {
    navigator.clipboard.writeText(teamDetails.teamCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
      <h1
        ref={TeamsectionRef}
        className="popup bg-white bg-clip-text text-transparent text-[4rem] md:text-[6rem] lg:text-[12rem] font-extrabold opacity-50 absolute lg:top-[45px] top-[45px] md:top-[35px] lg:left-[500px] md:left-[240px] left-[100px] roboto-flex tracking-normal z-[0]"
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

      <main className="container mx-auto lg:mt-[130px] md:mt-[100px] mt-[50px]">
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
          className="flex flex-col lg:flex-row min-h-screen w-full justify-center items-center lg:items-stretch px-4 lg:space-x-16 md:space-y-14 lg:space-y-0"
        >
          <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative left-div flex-grow space-y-4">
          {!isParticipantInTeam(teamDetails, newMember.uniqueID) && (
              <button onClick={toggleJoining}
                className={`w-full px-4 py-2 text-white rounded-full focus:outline-none transition-transform duration-300 ease-in-out font-bold ${isJoining ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"
                  }`}>
                {isJoining ? "Cancel Joining" : "Join Team"}
              </button>
            )}
            {isJoining && teamDetails.members.length < teamDetails.teamSize && (
              <div className="first-div p-4 bg-white rounded-[40px]">
                <h2 className="text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex ml-5 z-30">
                  JOIN TEAM
                </h2>
                <form
                   onSubmit={(e) => handleAddMember(e, newMember, teamDetails, setTeamDetails, setNewMember, setIsSubmitting)}
                  className="space-y-4 px-5 text-[#4C5661]"
                >
                  <div className="mb-4">
                    <label className="block text-sm font-bold mb-2 montserrat">
                      Team Member Id
                    </label>
                    <input
                      type="text"
                      name="uniqueID"
                      value={newMember.uniqueID}
                      readOnly
                      // onChange={(e) =>
                      //   setNewMember({ ...newMember, uniqueID: e.target.value })
                      // }
                      className="w-full px-4 py-2 bg-gray-200 rounded-md"
                      required
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-bold mb-2 montserrat">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={newMember.name}
                      onChange={(e) =>
                        setNewMember({ ...newMember, name: e.target.value })
                      }
                      className="w-full px-4 py-2 bg-gray-200 rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 montserrat">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={newMember.email}
                      onChange={(e) =>
                        setNewMember({ ...newMember, email: e.target.value })
                      }
                      className="w-full px-4 py-2 bg-gray-200 rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-2 montserrat">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={newMember.phone}
                      onChange={(e) =>
                        setNewMember({ ...newMember, phone: e.target.value })
                      }
                      className="w-full px-4 py-2 bg-gray-200 rounded-md"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className={`w-full p-3 bg-blue-600 text-white font-bold rounded-md relative inline-block transition-transform duration-300 ease-in-out hover:scale-105 ${isSubmitting ? "bg-gray-400" : "hover:bg-blue-700"
                      }`}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Joining..." : "Join Team"}
                  </button>
                </form>
              </div>
            )}
            <div className="second-div p-4 bg-white rounded-[40px]">
              <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex ml-10 z-30">
                TEAM DETAILS
              </h1>
              <div className="mt-6 px-10 text-[#4C5661]">
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat cursor-not-allowed">
                    Team Name
                  </label>
                  <input
                    type="text"
                    value={teamDetails.teamName}
                    disabled
                    className="w-full px-4 py-2 bg-gray-200 rounded-md  cursor-not-allowed"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat cursor-not-allowed">
                    Team Size
                  </label>
                  <input
                    type="text"
                    value={teamDetails.teamSize}
                    disabled
                    className="w-full px-4 py-2 bg-gray-200 rounded-md cursor-not-allowed"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat cursor-not-allowed">
                    Category
                  </label>
                  <input
                    type="text"
                    value={teamDetails.category}
                    disabled
                    className="w-full px-4 py-2 bg-gray-200 rounded-md cursor-not-allowed"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat cursor-not-allowed">
                    Invite Code
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      value={teamDetails.teamCode}
                      disabled
                      className="w-full px-4 py-2 bg-gray-200 rounded-l-md cursor-not-allowed"
                    />
                    <button
                      onClick={handleCopyCode}
                      className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600 transition"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2 montserrat">
                    Team Members
                  </label>
                  <ul>
                    {teamDetails.members.map((member, index) => (
                      <li key={index} className="mb-2">
                        <span>
                          {member.name} ({member.role}) - {member.email}
                        </span>
                        {index > 0 && (
                          <>

                            <button
                              onClick={() => handleRemoveMember(member.email, teamDetails, newMember, setTeamDetails, setIsSubmitting)}
                              className="text-red-500 hover:text-red-700 font-bold ml-4"
                            >
                              Remove
                            </button>

                            <button
                              onClick={() => handleLeaveTeam(teamDetails, newMember, setTeamDetails, navigate)}
                              className="text-red-400 font-bold rounded-md transition hover:bg-red-700 ml-2"
                            >
                              Leave Team
                            </button>

                          </>

                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => handleDeleteTeam(teamDetails, newMember, setIsSubmitting, navigate)}
                  className={`w-full p-3 bg-red-600 text-white font-bold rounded-md transition duration-300 ease-in-out hover:bg-red-700 ${isSubmitting ? "bg-gray-400 cursor-not-allowed" : ""}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Deleting..." : "Delete Team"}
                </button>
                {teamDetails.members.length === teamDetails.teamSize && (
                  <div className="mb-4">
                    <label className="block text-sm font-bold mb-2 montserrat">
                      PPT Link
                    </label>
                    <textarea
                      value={pptLink}
                      onChange={(e) => setPptLink(e.target.value)}
                      className="w-full px-4 py-2 border rounded-md"
                      placeholder="Enter your PPT link here"
                    />
                  </div>
                )}
                <div className="mt-8">
                  {isTeamReady && ( // Only show the button when team size is met
                    <button
                      onClick={() => handleTeamRegister(teamDetails, newMember, pptLink, setIsRegistering, navigate)}
                      disabled={isRegistering || !pptLink} // Disable when registering or if no PPT link
                      className={`w-full p-3 text-white font-bold rounded-md transition ${isRegistering
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-700 relative inline-block transition-transform duration-300 ease-in-out hover:scale-105"
                        } text-white font-bold py-2 px-4 rounded-lg`}
                    >
                      {isRegistering ? "Registering..." : "Register"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="right-div right-part w-full lg:w-[50%] md:w-[75%] lg:p-2 p-4 md:p-0 flex flex-col items-start justify-start right-div md:pt-10 lg:pt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md flex-grow">
            <h2 className="text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex ml-12 z-30">
              DETAILS
            </h2>
            <div className="flex lg:mt-[-25px] md:mt-[-10px] lg:pl-[550px] md:pl-[450px]">
              <Link to="/teamup">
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

            <div className="relative w-full h-[400px] mb-4 mt-4 px-6">
              <img
                src="/hackathonvideobg.png"
                alt="Background"
                className="w-full h-[400px] object-cover rounded-[40px]"
              />
              <div className="absolute inset-0 flex items-center justify-center mt-16">
                <video
                  autoPlay
                  loop
                  muted
                  className="w-[70%] h-[300px] rounded-lg"
                >
                  <source src="/hackathonvideo.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            <div className="mt-8 px-10">
              <h2 className="lg:text-2xl md:text-xl text-xl font-semibold text-[#4C5661] mb-4 montserrat">
                Instructions
              </h2>

              {/* Scrollable Div for Instructions */}
              <div
                className="h-[300px] overflow-y-auto rounded-md text-[#8D8A8A] montserrat lg:text-[16px] md:text-sm text-sm"
                style={{
                  scrollbarWidth: "thin" /* For Firefox */,
                  scrollbarColor: "#4C5661 transparent" /* For Firefox */,
                }}
              >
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
                `}</style>
                <p className="mb-2">
                  AI & ML Hackathon organizers wish to know the following for
                  evaluating your application.
                </p>
                <p className="mb-2">Idea Submission *</p>
                <p className="mb-2">Procedure</p>
                <p className="mb-2">
                  Each Team, or Participant (in case of solo participation) is
                  requested to upload their idea presentation in a given format.
                </p>
                <p className="mb-2 font-bold">
                  NOTE: ONLY ONE MEMBER PER TEAM (PREFERABLY THE TEAM LEADER
                  SHOULD UPLOAD THE IDEA)
                </p>
                <p className="mb-2">Steps:</p>
                <ol className="list-decimal pl-5">
                  <li>
                    upload idea ppt in the given format.{" "}
                    <a
                      href="https://docs.google.com/presentation/d/1rT2aXHUy0dxfHIOur4TQfAOea3AU2FYY/edit?usp=sharing&ouid=106159913739487659631&rtpof=true&sd=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      Click here
                    </a>
                  </li>
                  <li>
                    Name your ppt with your team name. (You will get
                    disqualified if the name of the ppt will not be same as the
                    team name.)
                  </li>
                  <li>If you are an individual you can give your own name.</li>
                </ol>
              </div>
            </div>
          </div>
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

export default Hackathondetails;