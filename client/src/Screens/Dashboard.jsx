import React, { useState, useEffect } from "react";
import Profile from "../components/Profile";
import Notification from "../components/Notification";
import Announcements from "../components/Announcements";
import { Link } from "react-router-dom";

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
    <div className="bg-gradient-to-r from-purple-200 to-blue-100 min-h-screen p-5">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300"
        >
          <img
            src="/gototop.png" // Update the path according to where your image is stored
            alt="Go to top"
            className="w-6 h-6"
          />
        </button>
      )}
      <div className="fixed top-[200px] left-0 flex items-center z-50">
        {/* Panel Container */}
        <div className="backdrop-blur-3xl w-[80px] h-[270px] flex flex-col items-center py-6 rounded-r-[30px] shadow-2xl">
          {/* Search Icon */}
          <div className="mb-8 cursor-pointer">
            <img src="/search.png" alt="Search" className="w-8 h-8" />
          </div>

          {/* Refresh Icon */}
          <Link to="/events"><div className="mb-8 cursor-pointer">
            <img src="/ongoing.png" alt="Ongoing" className="w-8 h-8" />
          </div></Link>

          {/* Chat Icon */}
          <div className="mb-8 cursor-pointer">
            <img src="/certificate.png" alt="Certificate" className="w-8 h-8" />
          </div>

          {/* Clock Icon */}
          <Link to="/history"><div className="cursor-pointer">
            <img src="/history.png" alt="History" className="w-8 h-8" />
          </div></Link>
        </div>
      </div>
      <h1 className="text-white text-[12rem] font-bold opacity-50 absolute top-[440px] left-[250px] flex flex-col items-center justify-center z-0">
        FUTURE
      </h1>
      <h2 className="text-white text-[12rem] font-bold opacity-50 mt-[-2rem] absolute top-[680px] left-[570px] flex flex-col items-center justify-center z-0">
        TECH
      </h2>
      <h1 className="text-white text-[13rem] tracking-[0.15em] font-bold opacity-50 absolute top-[1360px] left-[150px] flex flex-col items-center justify-center z-0">
        NUMBERS
      </h1>
      <header className="flex justify-between items-center p-3 backdrop-blur-lg shadow-lg rounded-[30px] z-10">
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-3">
            <img src="logo.png" alt="PUAISO Logo" className="h-10" />
            <Link to="/dashboard">
              <p>PUAISO</p>
            </Link>
          </div>
          <nav className="flex space-x-8 text-gray-600">
            <Link to="/events#event"><a href="#" className="hover:text-black ml-[50px]">
              Event
            </a></Link>
            <Link to="/events#workshop"><a href="#" className="hover:text-black">
              Workshop
            </a></Link>
            <Link to="/events#seminar"><a href="#" className="hover:text-black">
              Seminar
            </a></Link>
          </nav>
        </div>
        <div className="flex items-center space-x-4">
          <a href="#" className="pr-3" onClick={toggleAnnouncementsPopup}>
            {" "}
            {/* Toggle Announcements pop-up */}
            <img src="/announce.png" alt="announcement" className="w-8 h-8" />
          </a>
          <a href="#" className="pr-3" onClick={toggleNotificationPopup}>
            {" "}
            {/* Toggle notification pop-up */}
            <img src="/notify.png" alt="notification" className="w-8 h-8" />
          </a>
          <a href="#" className="pr-7" onClick={toggleProfilePopup}>
            {" "}
            {/* Toggle profile pop-up */}
            <img
              src="/profile.png"
              alt="profile"
              className="w-8 h-8 cursor-pointer"
            />
          </a>
        </div>
      </header>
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
      <main className="container mx-auto px-6 mt-12 z-10">
        <section className="text-center md:text-left flex flex-col md:flex-row justify-center items-center">
          <div className="space-y-6 md:w-1/2">
            <h1 className="text-6xl font-bold text-gray-800">
              WELCOME TO <br /> AI COMMUNITY
            </h1>
            <p className="text-gray-600">
              We envision a world where AI and Web3 converge to create a
              decentralized and intelligent ecosystem. This synergy will enable
              unprecedented advancements in automation, decision-making, and
              digital interactions, empowering individuals and organizations
              alike.
            </p>
            <button className="flex items-center bg-black text-white py-1 px-2 rounded-full">
              <p className="mx-4">Explore</p>
              <span className="ml-3">
                <img src="/hoarr.png" alt="" className="w-11 h-11" />
              </span>
            </button>
          </div>
          <div className="md:w-[500px] mt-12 md:mt-0 flex-justify-start z-10">
            <img
              src="/hobrain.png"
              alt="AI Brain"
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        <section className="mt-1 grid grid-cols-1 md:grid-cols-2 gap-10 z-10">
          <div className="bg-white p-3 rounded-lg shadow-lg w-[412px] flex items-center mx-[110px]">
            <div className="flex space-x-4">
              <img
                src="/hovision.png"
                alt="Vision"
                className="w-24 h-auto object-cover"
              />
              <div className="z-10">
                <h2 className="text-lg font-bold">Vision</h2>
                <p className="text-sm text-gray-600">
                  We envision a world where AI and Web3 converge to create a
                  decentralized and intelligent ecosystem.
                </p>
              </div>
            </div>
          </div>

          <div className="  flex items-center h-[40px] w-[350px] mx-auto gap-0 z-10">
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
        <section className="mt-[150px] flex flex-col md:flex-row items-center md:justify-center ml-[120px]">
          <div className="md:w-1/2 text-left">
            <h1
              className="text-gray-800 text-6xl font-bold"
              style={{ lineHeight: "1" }}
            >
              JAW
              <br />
              DROP
              <br />
              PER
            </h1>

            <p className="text-gray-600 mt-4 text-[10px] w-[400px]">
              Today marks the inaugural day of our AI Society Community, a
              pioneering initiative founded to unite AI and Web3 enthusiasts
              from around the globe. Our journey begins with a shared vision to
              foster collaboration, innovation, and growth in these cutting-edge
              fields. As we embark on this exciting adventure, we invite you to
              join us in shaping the future of technology and making impactful
              strides together.
            </p>
            <br />
            <div className="bg-white p-3 rounded-lg shadow-lg w-[412px] flex items-center">
              <div className="flex space-x-4">
                <img
                  src="/hovision.png"
                  alt="Mission"
                  className="w-24 h-auto object-cover"
                />
                <div className="z-10">
                  <h2 className="text-lg font-bold">Mission</h2>
                  <p className="text-[12px] text-gray-600">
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
          <div className="md:w-1/2 mt-10 md:mt-0 relative flex justify-center">
            <div className="relative w-[80%]">
              <img
                src="/hojdp.png" // replace with actual image path
                alt="Person"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute top-[27%] left-[-12%] space-y-4 text-right">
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
        <section className="mt-[240px]">
          {/* Footer Design */}
          <footer className="">
            <div className="flex flex-col md:flex-row justify-between bg-[#2F2F2F] text-white p-10 rounded-[30px]">
              {/* Left side */}
              <div className="flex flex-col space-y-7">
                <h1 className="font-bold text-2xl">PUAISO</h1>
                <div className="flex space-x-[60px]">
                  <nav className="space-y-7 text-gray-400 font-semibold">
                    <a href="#" className="block">
                      About Us
                    </a>
                    <a href="#" className="block">
                      Work with us
                    </a>
                    <a href="#" className="block">
                      Contact us
                    </a>
                  </nav>
                  <nav className="space-y-7 text-gray-400 font-semibold">
                    <a href="#" className="block">
                      Vision
                    </a>
                    <a href="#" className="block">
                      Mission
                    </a>
                  </nav>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex flex-col items-center mt-6 md:mt-[40px] mr-[260px]">
                <h1 className="font-bold text-xl mr-[125px]">Social Media</h1>
                <div className="flex space-x-4 mt-4 ">
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/facebook.png"
                      alt="Facebook"
                      className="h-full w-full"
                    />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img src="/twitter.png" alt="X" className="h-full w-full" />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/linkedin.png"
                      alt="LinkedIn"
                      className="h-full w-full"
                    />
                  </a>
                  <a href="#" className="bg-gray-700 rounded-full">
                    <img
                      src="/insta.png"
                      alt="Instagram"
                      className="h-full w-full"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* PUASIO Text */}
            <div className="flex justify-center mt-10">
              <img
                src="/PUAISO.png" // Replace with the actual path to your PUAISO image
                alt="PUAISO"
                className="h-auto w-[1350px]" // Adjust the height as needed
              />
            </div>

            {/* Bottom Links */}
            <div className="flex justify-between items-center mt-10 border-t border-gray-700 bg-[#2F2F2F] text-white p-8 rounded-[30px]">
              <p>Copyright©2024PUAISO</p>
              <div className="flex space-x-4">
                <a href="#" className="hover:underline">
                  Term Of Use
                </a>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
                <a href="#" className="hover:underline">
                  Licensing
                </a>
              </div>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
