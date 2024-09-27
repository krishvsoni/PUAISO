import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import axios from "axios";

const Hackathondetails = () => {
<<<<<<< HEAD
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
=======
  const [isClicked, setIsClicked] = useState(false);
  // Function to handle button click
  const handleClick = () => {
    setIsClicked(true);
  };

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
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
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

<<<<<<< HEAD
  
  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () => setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () => setIsAnnouncementsOpen(!isAnnouncementsOpen);

  return (
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5">
=======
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
    <div
      ref={PRSfadeInRef}
      className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen lg:p-5"
    >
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
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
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
<<<<<<< HEAD
        <section className="flex flex-col lg:flex-row min-h-screen w-full lg:justify-center items-center px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 md:space-y-8 lg:space-y-0">
          <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md left-div">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] z-30">
              TEAM DETAILS
=======
        <section className="flex flex-col lg:flex-row min-h-screen w-full lg:justify-center lg:items-stretch items-center px-4 lg:space-x-16 lg:mt-[150px] md:mt-[100px] mt-8 md:space-y-8 lg:space-y-0">
          <div className="flex-grow left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md left-div">
            <h1 className="relative text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px] z-30 flex">
              DETAILS
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
            </h1>
<<<<<<< HEAD
=======
            {/* Back Button with Arrow */}
            <div className="flex justify-end lg:mt-1 lg:pr-10 md:mt-6 md:pr-6 pr-5">
<<<<<<< HEAD
              <Link to="/jointeam"><button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                <img
                  src="/hackbackarrow.png"
                  alt="Arrow"
                  className="w-4 h-4 mr-2"
                />
                Back
              </button></Link>
=======
              <Link to="/events">
                <button className="flex items-center lg:text-2xl text-[#4C5661] inter">
                  <img
                    src="/hackbackarrow.png"
                    alt="Arrow"
                    className="w-4 h-4 mr-2"
                  />
                  Back
                </button>
              </Link>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
            </div>
            {/* Instructions Section */}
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
                  requested to upload their idea presentation in the given format.
                  This ppt shall be used for evaluation, therefore please
                  ensure to upload the presentation.
                </p>
                <p className="mb-2 font-bold">
                  NOTE: ONLY ONE MEMBER PER TEAM (PREFERABLY THE TEAM LEADER
                  SHOULD UPLOAD THE IDEA)
                </p>
                <p className="mb-2">Steps:</p>
                <ol className="list-decimal pl-5">
                  <li>
                    Upload idea ppt in the given format. For the format{" "}
                    <a
                      href="https://docs.google.com/presentation/d/1rT2aXHUy0dxfHIOur4TQfAOea3AU2FYY/edit?usp=sharing&ouid=106159913739487659631&rtpof=true&sd=true"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      Click here
                    </a>
                  </li>
                  <li>
                    Name your ppt with your team name and upload below (team
                    will get disqualify if the name of the ppt will not be same
                    as the team name)
                  </li>
                  <li>If you are an individual, you can give your name.</li>
                  {/* <li>Put your idea presentation in the google drive link.</li>
                  <li>Make it publicly shareable.</li>
                  <li>Paste the link in the given input box.</li> */}
                </ol>
              </div>
            </div>
            {/* Disabled Input Fields */}
>>>>>>> 7da3ef8af34aae50882b255c518c5c33d1c94afc
            <div className="mt-6 px-10 text-[#4C5661]">
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Team Name
                </label>
                <input
                  type="text"
<<<<<<< HEAD
                  value={teamDetails.teamName}
                  disabled
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md"
=======
                  placeholder="Membership ID"
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2  montserrat">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2  montserrat">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Team Size
                </label>
                <input
<<<<<<< HEAD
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
=======
                  type="tel"
                  placeholder="Phone"
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
                />
              </div>

              {/* Category Dropdown */}
              <div className="mb-4">
                <label className="block text-sm font-bold mb-2 montserrat">
                  Category
                </label>
                <select
                  defaultValue=""
                  className="w-full lg:w-[400px] px-4 py-2 bg-gray-200 rounded-md focus:outline-none inter"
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
            </div>
          </div>
          <div className="flex-grow right-part w-full lg:w-[50%] md:w-[75%] lg:p-8 p-4 md:p-0 flex flex-col items-center justify-center right-div md:pt-4 lg:pt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md right-div">
            {/* Muted Video Section */}
            <div className="relative w-full h-64 mb-4 mt-4 lg:px-0 md:px-8">
              {/* Background Image */}
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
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
<<<<<<< HEAD
=======
            {/* Team Members Section */}
            <div className="flex justify-center items-center w-full md:mt-[160px] mt-[100px] mb-4">
              <div className="grid grid-cols-2 md:gap-x-[150px] md:gap-y-8 gap-y-4">
                <div className="flex items-center space-x-6">
                  <img
                    src="/htm1.png"
                    alt="Leader"
                    className="w-12 h-12 rounded-full mr-2"
                  />
                  <div className="flex flex-col">
                    <p className="text-sm text-[#4C5661] montserrat font-semibold">
                      Hetashree
                    </p>
                    <p className="text-xs inter text-gray-500">leader</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <img
                    src="/htm2.png"
                    alt="Member"
                    className="w-12 h-12 rounded-full mr-2"
                  />
                  <div className="flex flex-col">
                    <p className="text-sm text-[#4C5661] montserrat font-semibold">
                      Rahul
                    </p>
                    <p className="text-xs inter text-gray-500">
                      not registered
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <img
                    src="/htm3.png"
                    alt="Member"
                    className="w-12 h-12 rounded-full mr-2"
                  />
                  <div className="flex flex-col">
                    <p className="text-sm text-[#4C5661] montserrat font-semibold">
                      Bhubnesh
                    </p>
                    <p className="text-xs inter text-gray-500">registered</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <img
                    src="/htm4.png"
                    alt="Member"
                    className="w-12 h-12 rounded-full mr-2"
                  />
                  <div className="flex flex-col">
                    <p className="text-sm text-[#4C5661] montserrat font-semibold">
                      Abhijeet
                    </p>
                    <p className="text-xs inter text-gray-500">
                      not registered
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Invite Code Section */}
            <div className="w-full mb-4 mt-4 px-4 md:px-10 lg:px-0">
              <label
                htmlFor="inviteCode"
                className="block text-[#4C5661] montserrat font-semibold mb-4"
              >
                Invite Code
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="inviteCode"
                  value="466d2e0e78"
                  disabled
                  className="w-full bg-gray-200 text-gray-600 px-4 py-2 rounded-lg border border-gray-300 mb-2"
                />
                <button
                  onClick={() => navigator.clipboard.writeText("466d2e0e78")}
                  className="absolute inset-y-0 right-0 px-4 py-2 bg-gray-300 text-gray-600 rounded-r-lg hover:bg-gray-400 h-[41px] "
                >
                  <img src="/copy.png" alt="Arrow" className="w-6 h-6" />
                </button>
              </div>
              {/* Register Button */}
              <button
                onClick={handleClick}
                disabled={isClicked}
                className={`w-full py-3 inter font-semibold mt-3 rounded-xl ${
                  isClicked
                    ? "bg-transparent border-dotted border-2 border-black text-black cursor-not-allowed" // Style for the clicked/disabled button
                    : "bg-[#29292B] text-white hover:bg-[#1f1f20]" // Style for the normal button, with hover effect
                }`}
              >
                {isClicked ? "Application under review" : "Register Team"}
              </button>
            </div>

            {/* Disclaimer */}
            <div className="flex justify-center items-center md:text-xs text-[10px] text-[#8D8A8A] montserrat lg:mt-4 w-full md:mb-2 lg:mb-0 px-4">
              {/* Image on the Left */}
              <img
                src="/disclaimer.png"
                alt="Reminder Icon"
                className="w-6 h-6 mr-2"
              />

              {/* Text on the Right */}
              <div>
                <p>Don't forget to submit your team for review before</p>
                <p>September 30th, 2024, 11:59 PM IST.</p>
              </div>
            </div>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Hackathondetails;
