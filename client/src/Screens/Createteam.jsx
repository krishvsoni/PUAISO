import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import DashHeader from "../components/DashHeader";
import AIandML from "../components/AIandML";
import { post } from "../utils/API";
import Footer from "../components/Footer";

const Createteam = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAnnouncementsOpen, setIsAnnouncementsOpen] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [teamLeaderName, setTeamLeaderName] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  // const uniqueID = localStorage.getItem("uniqueID");
  const { teamLeaderId } = location.state;
  const [isVisible, setIsVisible] = useState(false);
  const [loading, setLoading] = useState(false); // New loading state

  const toggleProfilePopup = () => setIsProfileOpen(!isProfileOpen);
  const toggleNotificationPopup = () =>
    setIsNotificationOpen(!isNotificationOpen);
  const toggleAnnouncementsPopup = () =>
    setIsAnnouncementsOpen(!isAnnouncementsOpen);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const validateFields = () => {
    if (!teamName) {
      setError("Team Name is required.");
      return false;
    }
    if (!teamLeaderName) {
      setError("Team Leader Name is required.");
      return false;
    }
    if (!email || !email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError("Team Leader Email is required and should be a valid email address.");
      return false;
    }
    if (!phone || !phone.match(/^\d{10}$/)) {
      setError("Team Leader Phone no. is required and should be of exactly 10 digits.");
      return false;
    }
    if (!teamSize || isNaN(teamSize) || teamSize > 5 || teamSize <= 0) {
      setError("Team Size should be a number and must be between 0 and 5.");
      return false;
    }
    if (!category) {
      setError("Category is required.");
      return false;
    }
    return true;
  };

  const handleCreateTeam = async () => {
    if (!validateFields()) return; // Validation before submission
    setLoading(true); // Set loading to true when submitting
    setError(""); // Reset error

    try {
      const response = await post("/api/hackathon/create-team", {
        teamName,
        teamLeaderId,
        teamLeaderName,
        teamSize,
        category,
        email,
        phone,
      });

      if (response.status === 201) {
        // Handle success
        const { teamId, teamCode } = response.data;
        console.log("Team created successfully:", teamId, teamCode);
        navigate("/hackathondetails", { state: { teamId, teamCode, teamName, teamSize, category } });
      } else {
        setError(response.data.message || "Failed to create team");
      }
    } catch (error) {
      console.log("Error creating team:", error);
      setError("An error occurred while creating the team");
    } finally {
      setLoading(false); // Set loading to false after submission
    }
  };

  // Refs for input fields
  const teamNameRef = useRef(null);
  const teamSizeRef = useRef(null);
  const categoryRef = useRef(null);
  const teamLeaderNameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);

  const handleKeyPress = (e, ref) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (ref) {
        ref.current.focus();
      }
    }
  };
  const handleCategoryKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleCreateTeam(); // Submit form after selecting category
    }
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
      {isVisible && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img src="/gototop.png" alt="Go to top" className="w-6 h-6" />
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
          <div className="left-div w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative bg-white rounded-[40px] backdrop-blur-md flex-grow min-h-full">
            <h1 className="text-[45px] md:text-[60px] lg:text-[90px] font-bold text-[#3E3F4E] roboto-flex mt-[-50px] ml-[25px] md:mt-[-45px] lg:mt-[-65px] lg:ml-[40px]">
              CREATE TEAM
            </h1>

            <div className="flex justify-end lg:mt-[-25px] lg:pr-10 md:mt-[-10px] md:pr-10 pr-8">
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

            {error && <div className="text-red-500 text-center">{error}</div>}

            <div className="px-5 mt-[20px]">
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
                  ref={teamNameRef}
                  onKeyDown={(e) => handleKeyPress(e, teamLeaderNameRef)}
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
                  Team Leader Name
                </label>
                <input
                  type="text"
                  value={teamLeaderName}
                  onChange={(e) => {
                    setTeamLeaderName(e.target.value);
                    setError("");
                  }}
                  ref={teamLeaderNameRef}
                  onKeyDown={(e) => handleKeyPress(e, emailRef)}
                  placeholder="Enter Team Leader Name"
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Leader Email
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  ref={emailRef}
                  onKeyDown={(e) => handleKeyPress(e, phoneRef)}
                  placeholder="Enter Team Leader Email"
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-xl font-semibold mb-2 text-[#4C5661] montserrat">
                  Team Leader Contact Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError("");
                  }}
                  ref={phoneRef}
                  onKeyDown={(e) => handleKeyPress(e, teamSizeRef)}
                  placeholder="Enter Contact Number"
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
                  ref={teamSizeRef}
                  onKeyDown={(e) => handleKeyPress(e, categoryRef)}
                  placeholder="Enter Team Size"
                  className="w-full p-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-2xl"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold mb-2 text-[#4C5661] montserrat">
                  Category
                </label>
                <select
                  defaultValue=""
                  className="w-full px-4 py-3 text-[#4C5661] bg-gray-100 border border-gray-300 rounded-xl focus:outline-none inter"
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setError("");
                  }}
                  ref={categoryRef}
                  onKeyDown={handleCategoryKeyPress}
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

              <div className="flex justify-center mb-4">
                <button
                  onClick={handleCreateTeam}
                  className={`w-full py-3 bg-blue-500 text-white rounded-lg relative inline-block transition-transform duration-300 ease-in-out hover:scale-105 ${
                    loading
                      ? "cursor-not-allowed opacity-50"
                      : "hover:bg-blue-600"
                  }`}
                  disabled={loading}
                >
                  {loading ? "Creating..." : "Create Team"}
                </button>
              </div>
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

export default Createteam;