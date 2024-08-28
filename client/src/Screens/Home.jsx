import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home = () => {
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
      <h1 className="text-white text-[5rem] lg:text-[256px] mt-[-2rem] absolute top-[950px] lg:top-[640px] left-[60px] lg:left-[250px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        FUTURE
      </h1>
      <h2 className="text-white text-[5rem] lg:text-[256px] mt-[-2rem] absolute top-[1050px] lg:top-[900px] left-[100px] lg:left-[650px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        TECH
      </h2>
      <h1 className="text-white text-[4rem] lg:text-[256px] mt-[-2rem] absolute top-[1950px] lg:top-[1880px] left-[60px] lg:left-[100px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        NUMBERS
      </h1>
      <Header />

      <main className="mx-auto px-6 z-10 mt-5">
        <section className="w-[100%] mx-auto text-center md:text-left flex flex-col md:flex-row justify-center items-center">
          <div className="space-y-6 md:w-1/2">
            <h1 className="text-3xl leading-[105px] lg:text-[95px] tracking-[1%] font-bold text-[#3E3F4E] outfit">
              WELCOME TO AI COMMUNITY
            </h1>
            <p className="text-[#858585] outfit text-[12px] leading-[14.4px] tracking-[-1.6%] pr-64">
              We envision a world where AI and Web3 converge to create a decentralized and intelligent ecosystem. This synergy will enable unprecedented advancements in automation, decision-making, and digital interactions, empowering individuals and organizations alike, decision-making, and digital interactions,
              individuals and organizations alike.
            </p>
            <Link to="signup">
              <button className="relative flex items-center bg-black text-white py-1 px-4 rounded-full mt-5 w-[328px] h-[69px]">
                <p className="ml-8 text-[15px] lg:text-[21px] outfit mx-auto">
                  Join the Community
                </p>
                <span className="absolute right-1 flex items-center justify-center w-[58px] h-[58px] rounded-full bg-white">
                  <img src="/hoarr.png" alt="" className="w-6 h-6" />
                </span>
              </button>
            </Link>
          </div>
          <div className="w-80 md:w-[500px] mt-12 md:mt-20 flex z-10 lg:w-[580px]">
            <img
              src="/hobrain.png"
              alt="AI Brain"
              className="w-full h-auto object-cover"
            />
          </div>
        </section>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 ">
          <div className="bg-white p-3 lg:p-3 xl:p-4 rounded-[30px] opacity-[85%] shadow-lg w-full lg:w-[412.8px] lg:h-[205.6px] xl:w-[500px] mx-auto flex items-center z-10">
            <div className="flex space-x-4 lg:space-x-6 xl:space-x-8">
              <img
                src="/hovision.png"
                alt="Vision"
                className="w-24 lg:w-32 xl:w-40 h-auto object-cover"
              />
              {/* <div className="z-10 flex flex-col space-y-3 my-2"> */}
              <div className="z-10">
                <p className="outfit text-lg lg:text-[22.4px] xl:text-[22.4px]">
                  Vision
                </p>
                <p className="outfit text-sm lg:text-[11.2px] xl:text-[11.2px] text-[#858585] leading-[14.4px] tracking-[-1.6%]">
                  We envision a world where AI and Web3 <br />
                  converge to create a decentralized and <br />
                  intelligent ecosystem. This synergy will enable <br />
                  unprecedented advancements in automation, <br />
                  decision-making, and digital interactions, <br />
                  empowering individuals and <br />
                  organizations alike.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center h-[40px] w-[480px] mx-auto z-10 space-x-2">
            <div className="h-full flex flex-col justify-center space-y-1">
              <p className="text-[16px] font-bold text-[#000005] outfit leading-[14.4px] tracking-[-1.6%]">
                AI Technology
              </p>
              <p className="text-[#85868B] text-[12px] outfit leading-[14.4px] tracking-[-1.6%] font-bold">What you should know</p>
            </div>

            {/* Separator Bar */}
            <div className="bg-[#000000] opacity-60 w-[2px] h-[120%]"></div>

            <div className="w-[70%] h-full flex items-center p-2">
              <p className="text-[#000005] opacity-60 text-[10px] outfit font-semibold">
                Join a vibrant community of innovators, access state-of-the-art
                facilities, and connect with industry leaders. Our comprehensive
                programs prepare you for exciting opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* --------------------------------------------- JAW DROPPER ----------------------------------------------------- */}
        {/* ---------------------------------------------------------------------------------------------------------------- */}

        <section className="mt-[200px] flex flex-col md:flex-row items-center md:justify-center w-[100%] mx-auto px-4 py-3 ">
          <div className="md:w-1/2 text-left flex flex-col  mx-auto justify-center  py-4">
            <div className="lg:ml-20 z-10">
              <h1
                className="text-[#3E3F4E] outfit text-[45px] lg:text-[100px] font-bold"
                style={{ lineHeight: "1" }}
              >
                JAW
                <br />
                DROP
                <br />
                PER
              </h1>

              <p className="text-[#858585] leading-[14.4px] tracking-[-1.6%] outfit mt-1 text-[14px] w-fit">
              Today marks the inaugural day of our AI Society Community, a <br />
              pioneering initiative founded to unite AI and Web3 enthusiasts from <br />
              around the globe. Our journey began with a shared vision to foster <br />
              collaboration, innovation, and growth in these cutting-edge fields. As we <br />
              embark on this exciting adventure, we invite you to join us in shaping the <br />
              future of technology and making impactful strides together.
              </p>
              <br />

              <div className="bg-white p-3 lg: xl: rounded-[30px] opacity-[85%] shadow-lg w-full lg:w-[412.8px] lg:h-[205.6px] xl:w-[500px] mx-auto flex items-center z-10 lg:ml-0 lg:mt-10">
                <div className="flex space-x-4 lg:space-x-6 xl:space-x-8">
                  <img
                    src="/hovision.png"
                    alt="Mission"
                    className="w-24 lg:w-32 xl:w-40 h-auto object-cover"
                  />
                  <div className="z-10">
                    <p className="outfit text-lg lg:text-[22.4px] xl:text-[22.4px]">Mission</p>
                    <p className="outfit text-sm lg:text-[11.2px] xl:text-[11.2px] text-[#858585] leading-[14.4px] tracking-[-1.6%]">
                    We envision a world where AI and Web3 <br />
                  converge to create a decentralized and <br />
                  intelligent ecosystem. This synergy will enable <br />
                  unprecedented advancements in automation, <br />
                  decision-making, and digital interactions, <br />
                  empowering individuals and <br />
                  organizations alike.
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
        <section className="lg:mt-[280px] mt-[90px] mb-1">
          {/* Footer Design */}
          <Footer />
        </section>
      </main>
    </div>
  );
};

export default Home;
