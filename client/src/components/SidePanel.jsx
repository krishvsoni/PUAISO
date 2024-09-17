import {  useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const SidePanel = () => {
  const sectionRef = useRef(null);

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

    const sectionElement = sectionRef.current;
    if (sectionElement) {
      observer.observe(sectionElement);
    }

    return () => {
      if (sectionElement) {
        observer.unobserve(sectionElement);
      }
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="fade-in-slide-left fixed top-[200px] left-0 flex items-center z-30"
    >
      {/* Panel Container */}
      <div className="backdrop-blur-3xl w-14 h-[220px]  md:w-[80px] md:h-[270px] flex flex-col items-center py-6 rounded-r-[30px] shadow-2xl">
        {/* Search Icon */}
        <div className="mb-8 cursor-pointer relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
          <img src="/search.png" alt="Search" className="w-5 h-5 md:w-8 md:h-8" />
        </div>

        {/* Refresh Icon */}
        <Link to="/events">
          <div className="mb-8 cursor-pointer relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            <img
              src="/ongoing.png"
              alt="Ongoing"
              className="w-5 h-5 md:w-8 md:h-8"
            />
          </div>
        </Link>

        {/* Chat Icon */}
        <div className="mb-8 cursor-pointer relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
          <img
            src="/certificate.png"
            alt="Certificate"
            className="w-5 h-5 md:w-8 md:h-8"
          />
        </div>

        {/* Clock Icon */}
        <Link to="/history">
          <div className="cursor-pointer relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            <img src="/history.png" alt="History" className="w-5 h-5 md:w-8 md:h-8" />
          </div>
        </Link>
      </div>
      <style>
        {`
          .fade-in-slide-left {
            opacity: 0;
            transform: translateX(-50px); /* Start from the left */
            transition: opacity 0.8s ease-out, transform 0.8s ease-out; /* Animation duration */
          }

          /* When the element is in view */
          .fade-in-slide-left.show {
            opacity: 1;
            transform: translateX(0); /* Slide into the final position */
          }
        `}
      </style>
    </div>
  );
};

export default SidePanel;
