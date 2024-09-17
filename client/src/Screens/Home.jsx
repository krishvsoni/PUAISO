import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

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

  const WASBsectionRef = useRef(null);
  const JDPsectionRef = useRef(null);
  const FOOsectionRef = useRef(null);
  const FutsectionRef = useRef(null);
  const TecsectionRef = useRef(null);
  const NumsectionRef = useRef(null);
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
    const WASBsectionElement = WASBsectionRef.current;
    const JDPsectionElement = JDPsectionRef.current;
    const FOOsectionElement = FOOsectionRef.current;
    const FutsectionElement = FutsectionRef.current;
    const TecsectionElement = TecsectionRef.current;
    const NumsectionElement = NumsectionRef.current;
    if (WASBsectionElement) {
      observer.observe(WASBsectionElement);
    }
    if (JDPsectionElement) {
      observer.observe(JDPsectionElement);
    }
    if (FOOsectionElement) {
      observer.observe(FOOsectionElement);
    }
    if (FutsectionElement) {
      observer.observe(FutsectionElement);
    }
    if (TecsectionElement) {
      observer.observe(TecsectionElement);
    }
    if (NumsectionElement) {
      observer.observe(NumsectionElement);
    }
    return () => {
      if (WASBsectionElement) {
        observer.unobserve(WASBsectionElement);
      }
      if (JDPsectionElement) {
        observer.unobserve(JDPsectionElement);
      }
      if (FOOsectionElement) {
        observer.unobserve(FOOsectionElement);
      }
      if (FutsectionElement) {
        observer.unobserve(FutsectionElement);
      }
      if (TecsectionElement) {
        observer.unobserve(TecsectionElement);
      }
      if (NumsectionElement) {
        observer.unobserve(NumsectionElement);
      }
    };
  }, []);

  return (
    // <div className="bg-gradient-to-r from-purple-200 to-blue-100 min-h-screen p-5">
    <div className="bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen min-h-screen p-5">
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 p-3 bg-blue-500 rounded-full shadow-lg hover:bg-blue-700 transition duration-300 z-50"
        >
          <img src="/gototop.png" alt="Go to Top" className="h-6 w-6" />
        </button>
      )}
      <p ref={FutsectionRef} className="fade-in-left text-white text-[60px] md:text-[150px] lg:text-[256px] mt-[-2rem] absolute top-[700px] md:top-[510px] left-[20px] md:left-[100px] lg:left-[250px] lg:top-[705px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        FUTURE
      </p>
      <p ref={TecsectionRef} className="fade-in-right text-white text-[60px] md:text-[150px] lg:text-[256px] mt-[-2rem] absolute top-[1080px] md:top-[740px] left-[180px] md:left-[250px] lg:left-[550px] lg:top-[950px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        TECH
      </p>
      <p ref={NumsectionRef} className="popup text-white text-[60px] md:text-[150px] lg:text-[256px] mt-[-2rem] absolute top-[2015px] md:top-[1370px] left-[70px] md:left-[50px] lg:left-[100px] lg:top-[1800px] flex flex-col items-center justify-center z-0 roboto-flex font-extrabold opacity-25">
        NUMBERS
      </p>
      <Header />
      <style>
        {`
        .fade-in-left {
  opacity: 0;
  transform: translateX(-90px); /* Start from the left */
  transition: opacity 1s ease-out 1s, transform 1s ease-out 1s; /* Animation duration */
}

/* When the element is in view */
.fade-in-left.show {
  opacity: 0.25;
  transform: translateX(0); /* Move to the final position */
}
  .fade-in-right {
  opacity: 0;
  transform: translateX(90px); /* Start from the right */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.fade-in-right.show {
  opacity: 0.25;
  transform: translateX(0); /* Move to the final position */
}
  .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 0.25;
  transform: scale(1); /* Scale to full size */
}

        `}
      </style>

      <main className="mx-auto md:px-4 z-10 mt-5">
        <section
          ref={PRSfadeInRef}
          className="w-[100%] mx-auto text-center md:text-left flex flex-col md:flex-row justify-center items-center lg:px-0 px-4"
        >
          <div className="space-y-6 md:w-1/2 left-div">
            <p className="text-3xl md:text-[42px] lg:leading-[105px] lg:text-[95px] lg:tracking-[1%] font-bold text-[#3E3F4E] outfit">
              WELCOME TO AI COMMUNITY
            </p>
            <p className="text-[#858585] outfit text-sm md:text-base lg:text-lg leading-relaxed tracking-wide md:pr-16">
              Welcome to our AI Community, a hub for passionate minds dedicated
              to exploring and advancing artificial intelligence. Our platform
              fosters collaboration, learning, and innovation, bringing together
              individuals from all levels of expertise. Join us to connect,
              share ideas, and be at the forefront of AI future.
            </p>
            <Link to="signup">
              <button className="relative flex items-center bg-black text-white py-2 px-6 rounded-full mt-5 w-full md:w-[328px] h-[69px] transition-transform duration-300 ease-in-out hover:scale-110">
                <p className="ml-8 text-sm md:text-lg lg:text-[21px] outfit mx-auto">
                  Join the Community
                </p>
                <span className="absolute right-1 flex items-center justify-center w-[58px] h-[58px] rounded-full bg-white">
                  <img src="/hoarr.png" alt="" className="w-6 h-6" />
                </span>
              </button>
            </Link>
          </div>
          <div className="w-60 md:w-[400px] lg:w-[580px] mt-12 md:mt-20 flex z-10 right-div">
            <img
              src="/hobrain.png"
              alt="AI Brain"
              className="w-full h-auto object-cover"
            />
          </div>
          <style>
            {`
            /* Initial state for both divs */
            .left-div, .right-div {
              opacity: 0;
              transform: translateX(0); /* Default no movement */
              transition: opacity 1s ease-out 0.5s, transform 1s ease-out 0.5s;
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
        </section>

        <section ref={WASBsectionRef} className="fade-in-up mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 lg:mr-72 lg:px-0 px-4">
          <div className="bg-white p-3 lg:p-4 rounded-2xl opacity-85 shadow-lg w-full lg:w-[412.8px] mx-auto flex items-center z-10">
            <div className="flex space-x-4">
              <div>
                <img
                  src="/hovision.png"
                  alt="vision"
                  className="lg:w-[300px] w-32 h-32 lg:h-[160px]"
                />
              </div>
              <div>
                <p className="outfit text-[30px] lg:text-[50px]">Vision</p>
                <p className="outfit text-[#858585] text-[12px] lg:text-[16px] lg:leading-[20px] lg:tracking-[-1.6%] block lg:hidden">
                  We envision a future where artificial <br />
                  intelligence serves as a powerful tool to <br />
                  enhance human potential, foster creativity, <br />
                  and drive meaningful innovation. Our <br />
                  community is committed to making AI <br />
                  accessible, ethical, and impactful, <br />
                  empowering individuals and organizations <br />
                  to harness its full potential for the betterment of society.
                </p>
                <p className="outfit text-[#858585] text-[12px] lg:text-[16px] lg:leading-[20px] lg:tracking-[-1.6%] hidden lg:block">
                  We envision a future where artificial intelligence <br />
                  serves as a powerful tool to enhance human potential, foster creativity, <br />
                  and drive meaningful innovation. <br />
                  Our community is committed to making AI accessible, <br />
                  ethical, and impactful, empowering individuals and <br />
                  organizations to harness its full potential for <br />
                  the betterment of society.
                </p>
              </div>

            </div>
          </div>

          <div className="flex items-center h-auto w-full mx-auto z-10 space-x-2 lg:ml-16 lg:mb-10">
            <div className="flex flex-col justify-center space-y-1">
              <p className="text-lg font-bold text-[#000005] outfit leading-relaxed">
                AI Technology
              </p>
              <p className="text-[#85868B] text-sm outfit leading-relaxed font-bold">
                What you should know
              </p>
            </div>

            <div className="bg-[#000000] opacity-60 w-1 h-full md:h-32 lg:h-16"></div>

            <div className="flex-1 p-2">
              <p className="text-[#000005] opacity-60 text-[10px] md:text-xs outfit font-semibold">
                Join a vibrant community of innovators, access state-of-the-art{" "}
                <br className="hidden lg:block" />
                facilities, and connect with industry leaders. Our comprehensive{" "}
                <br className="hidden lg:block" />
                programs prepare you for exciting opportunities.
              </p>
            </div>
          </div>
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

        <section ref={JDPsectionRef} className="fade-in-up mt-20 flex flex-col md:flex-row items-center md:justify-center w-[100%] mx-auto lg:px-4 py-3 px-4 md:space-x-10 lg:space-x-0">
          <div className="md:w-1/2 text-left flex flex-col mx-auto justify-center py-4">
            <div className="lg:ml-20 z-10">
              <h1 className="text-[#3E3F4E] outfit text-4xl md:text-5xl lg:text-[100px] font-bold leading-tight">
                JAW
                <br />
                DROP
                <br />
                PER
              </h1>

              <p className="text-[#858585] leading-relaxed tracking-wide outfit mt-1 text-xs md:text-sm lg:text-lg">
                Today marks the inaugural day of our AI Society Community, a
                pioneering initiative founded to unite AI and Web3 enthusiasts
                from around the globe. Our journey began with a shared vision to
                foster collaboration, innovation, and growth in these
                cutting-edge fields. As we embark on this exciting adventure, we
                invite you to join us in shaping the future of technology and
                making impactful strides together.
              </p>

              <div className="bg-white p-3 rounded-2xl opacity-85 shadow-lg w-full lg:w-[412.8px] mx-auto flex items-center z-10 mt-10 lg:mr-72">
                <div className="flex space-x-4">
                  <div>
                    <img
                      src="/hovision.png"
                      alt="vision"
                      className="lg:w-[300px] w-32 h-32 lg:h-[160px]"
                    />
                  </div>
                  <div>
                    <p className="outfit text-[15px] md:text-[22.4px]">
                      Mission
                    </p>
                    <p className="outfit text-[#858585] text-[8px] lg:text-[11.2px] lg:leading-[14.4px] lg:tracking-[-1.6%] block lg:hidden">
                      Our mission is to build a collaborative AI <br />
                      community that nurtures learning, innovation, and ethical
                      practices. foster
                      <br /> We aim to provide resources, knowledge
                      <br /> sharing,and create opportunities for
                      <br /> individuals to develop AI solutions that <br />{" "}
                      address real-world challenges. <br />
                      Through education, collaboration, and advocacy, we strive
                      to make AI
                      <br /> an inclusive and beneficial force for all.
                    </p>
                    <p className="outfit text-[#858585] text-[8px] lg:text-[11.2px] lg:leading-[14.4px] lg:tracking-[-1.6%] hidden lg:block">
                      Our mission is to build a collaborative AI <br />{" "}
                      community that nurtures learning, innovation,
                      <br /> and ethical practices. We aim to provide resources,{" "}
                      <br /> foster knowledge sharing, and create opportunities{" "}
                      <br /> for individuals to develop AI solutions that
                      address <br /> real-world challenges. Through education,{" "}
                      <br />
                      collaboration, and advocacy, we strive to make AI an
                      inclusive and beneficial force for all.{" "}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 mt-10 md:mt-0 relative flex justify-center">
            <div className="relative w-full max-w-xs md:max-w-sm lg:max-w-md">
              <img
                src="/hojdp.png"
                alt="Person"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute top-1/4 left-[-10%] md:left-[-15%] lg:left-[-12%] space-y-4 text-right">
                <div className="backdrop-blur-2xl p-3 rounded-2xl text-white text-center shadow-2xl w-32 ml-auto">
                  12+ Events
                </div>
                <div className="backdrop-blur-2xl p-3 rounded-2xl text-white text-center shadow-2xl w-40 ml-auto">
                  20+ Projects
                </div>
                <div className="backdrop-blur-2xl p-3 rounded-2xl text-white text-center shadow-2xl w-44 ml-auto">
                  200+ Members
                </div>
              </div>
            </div>
          </div>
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

        <section ref={FOOsectionRef} className="fade-in-up mt-24 mb-1 lg:mt-64">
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

export default Home;
