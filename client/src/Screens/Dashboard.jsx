import { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import DashHeader from "../components/DashHeader";
import SidePanel from "../components/SidePanel";

const Dashboard = () => {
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

  return (
    <div className="bg-gradient-to-r from-purple-200 to-blue-100 min-h-screen lg:p-5">
      {/* Go to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img src="/gototop.png" alt="Go to Top" className="h-6 w-6" />
        </button>
      )}

      {/* Lest side  */}
      <SidePanel/>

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

      <h1 className="text-white text-[5rem] lg:text-[12rem] font-bold opacity-50 mt-[-2rem] absolute top-[950px] lg:top-[460px] left-[60px] lg:left-[250px] flex flex-col items-center justify-center z-0">
        FUTURE
      </h1>
      <h2 className="text-white text-[5rem] lg:text-[12rem] font-bold opacity-50 mt-[-2rem] absolute top-[1050px] lg:top-[700px] left-[100px] lg:left-[710px] flex flex-col items-center justify-center z-0">
        TECH
      </h2>
      <h1 className="text-white text-[4rem] lg:text-[12rem] font-bold opacity-50 mt-[-2rem] absolute top-[1950px] lg:top-[1480px] left-[60px] lg:left-[270px] flex flex-col items-center justify-center z-0">
        NUMBERS
      </h1>
      <main className="mx-auto px-6 z-10 mt-5">
        <section className="w-[100%] mx-auto text-center md:text-left flex flex-col md:flex-row justify-center items-center">
          <div className="space-y-6 md:w-1/2">
            <h1 className="text-3xl lg:text-6xl font-bold text-gray-800">
              WELCOME TO <br /> AI COMMUNITY
            </h1>
            <p className="text-gray-600">
              We envision a world where AI and Web3 converge to create a
              decentralized and intelligent ecosystem. This synergy will enable
              unprecedented advancements in automation, decision-making, and
              digital interactions, empowering individuals and organizations
              alike.
            </p>
            <Link to="/events">
              <button className="flex items-center bg-black text-white py-1 px-4 rounded-full mt-5">
                <p className="mx-4 text-[15px] lg:text-[17px] ">
                  Explore
                </p>
                <span className="ml-3">
                  <img src="/hoarr.png" alt="" className="w-11 h-11" />
                </span>
              </button>
            </Link>
          </div>
          <div className="w-80 md:w-[500px] mt-12 md:mt-0 flex-justify-start z-10">
            <img
              src="/hobrain.png"
              alt="AI Brain"
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        <section className="mt-1 grid grid-cols-1 md:grid-cols-2 ">
          <div className="bg-white p-3 lg:p-3 xl:p-4 rounded-lg shadow-lg w-full lg:w-[412px] xl:w-[500px] mx-auto flex items-center z-10">
            <div className="flex space-x-4 lg:space-x-6 xl:space-x-8">
              <img
                src="/hovision.png"
                alt="Vision"
                className="w-24 lg:w-32 xl:w-40 h-auto object-cover"
              />
              <div className="z-10">
                <h2 className=" text-lg lg:text-xl xl:text-2xl font-bold">
                  Vision
                </h2>
                <p className=" text-sm lg:text-base xl:text-lg text-gray-600">
                  We envision a world where AI and Web3 converge to create a
                  decentralized and intelligent ecosystem.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center h-[40px] w-[350px] mx-auto gap-0 z-10">
            <div className="w-[30%] h-full flex flex-col justify-center p-2">
              <h3 className="text-[10px] font-bold text-gray-800">
                AI Technology
              </h3>
              <p className="text-gray-600 text-[8px]">What you should know</p>
            </div>

            {/* Separator Bar */}
            <div className="bg-gray-600 w-[2px] h-[80%]"></div>

            <div className="w-[70%] h-full flex items-center p-2">
              <p className="text-gray-600 text-[7px]">
                Join a vibrant community of innovators, access state-of-the-art
                facilities, and connect with industry leaders. Our comprehensive
                programs prepare you for exciting opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* --------------------------------------------- JAW DROPPER ----------------------------------------------------- */}
        {/* ---------------------------------------------------------------------------------------------------------------- */}

        <section className="mt-[100px] flex flex-col md:flex-row items-center md:justify-center w-[100%] mx-auto px-4 py-3 ">
          <div className="md:w-1/2 text-left flex flex-col  mx-auto justify-center  py-4">
            <div className="lg:ml-20 z-10">
              <h1
                className="text-gray-800 text-[45px] lg:text-[85px] font-bold"
                style={{ lineHeight: "1" }}
              >
                JAW
                <br />
                DROP
                <br />
                PER
              </h1>

              <p className="text-gray-600 mt-4 text-[14px] w-fit">
                Today marks the inaugural day of our AI Society Community, a
                pioneering initiative founded to unite AI and Web3 enthusiasts
                from around the globe. Our journey begins with a shared vision
                to foster collaboration, innovation, and growth in these
                cutting-edge fields. As we embark on this exciting adventure, we
                invite you to join us in shaping the future of technology and
                making impactful strides together.
              </p>
              <br />

              <div className="bg-white p-3 rounded-lg shadow-lg min-h-fit lg:w-fit">
                <div className="flex space-x-4">
                  <img
                    src="/hovision.png"
                    alt="Mission"
                    className="w-24 h-auto object-cover"
                  />
                  <div className="z-10">
                    <h2 className="text-lg font-bold">Mission</h2>
                    <p className="text-[12px] text-gray-600 w-fit lg:w-[350px] leading-4">
                      We envision a world where AI and Web3 converge to create a
                      decentralized and intelligent ecosystem. This synergy will
                      enable unprecedented advancements in automation,
                      decision-making, and digital interactions, empowering
                      individuals and organizations alike.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 mt-10 md:mt-0 relative flex justify-center ">
            <div className="relative w-[80%]">
              <img
                src="/hojdp.png" // replace with actual image path
                alt="Person"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute lg:top-[27%] lg:left-[-12%] space-y-4 text-right top-[27%] left-[-25%]">
                <div className="backdrop-blur-2xl p-3 rounded-[30px] text-white text-center shadow-2xl w-[150px] ml-auto">
                  12+ Events
                </div>
                <div className="backdrop-blur-2xl p-3 rounded-[30px] text-white text-center shadow-2xl w-[175px] ml-auto">
                  20+ Projects
                </div>
                <div className="backdrop-blur-2xl p-3 rounded-[30px] text-white text-center shadow-2xl w-[200px] ml-auto">
                  200+ Members
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Footer ---------------------------------- */}
        {/* -------------------------------------------------------------------------------------- */}
        <section className="lg:mt-[220px] mt-[90px] mb-1">
          {/* Footer Design */}
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
