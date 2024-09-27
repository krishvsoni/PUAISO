import React from "react";

const AIandML = () => {
  return (
    <div className="right-div right-part w-full lg:w-[50%] md:w-[75%] lg:p-2 p-4 md:p-0 flex flex-col items-start justify-center right-div md:pt-10 lg:pt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-[40px] shadow-md flex-grow min-h-full">
      {/* Image Div */}
      <div className="image-container mb-4 mt-4 px-4">
        <img
          src="/hackathonimg.png"
          alt="Event Image"
          className="w-[900px] rounded-t-[40px]"
        />
      </div>

      {/* Title and Profile Photos */}
      <div className="text-center mb-1 md:ml-4 lg:ml-8">
        <h1 className="text-3xl font-bold mb-2 gendy ">The PU AI Society Hackathon</h1>
        <div className="flex items-center space-x-2 mb-2 ml-2">
          <div className="relative flex">
            <img
              src="/logo.png"
              alt="logo"
              className="w-8 h-8 rounded-full z-30"
            />
          </div>
          <p className="text-[#4C5661] ml-2 text-sm md:text-base lg:text-lg ">Hosted by Hetashree and 2 others</p>
        </div>
      </div>

      {/* Date and Venue Info Div */}
      <div className="flex flex-col justify-start sm:flex-row w-full mb-6 lg:space-x-4 lg:ml-12 md:ml-6 ml-4 ">
        {/* Date Div */}
        <div className="flex items-center mb-4 sm:mb-0 sm:mr-4">
          <img src="/time.png" alt="Calendar Icon" className="w-8 h-8 mr-2" />
          <div>
<<<<<<< HEAD
            <h2 className="text-lg font-semibold text-[#4C5661] ">23rd March 2024</h2>
            <p className="text-[#87868A] text-sm md:text-base">10:00 AM - 3:00 PM GMT+5:30</p>
=======
            <h2 className="text-lg font-semibold text-[#4C5661] ">3rd - 4th oct 2024</h2>
            <p className="text-[#87868A]">09:45 AM Onwards</p>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
          </div>
        </div>

        {/* Venue Div */}
        <div className="flex items-center">
          <img
            src="/location.png"
            alt="Location Icon"
            className="w-8 h-8 mr-2"
          />
          <div>
            <h2 className="text-lg font-semibold text-[#4C5661] ">PIET Campus</h2>
<<<<<<< HEAD
            <p className="text-[#87868A] text-sm md:text-base">L-404, CV Raman Building</p>
=======
            <p className="text-[#87868A]">Update Forthcoming</p>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="mb-6 justify-start lg:mx-12 md:mx-6 mx-4">
        <h2 className="text-2xl font-bold mb-2 text-[#4C5661]">About</h2>
<<<<<<< HEAD
        <p className="text-[#8D8A8A] text-sm md:text-base lg:text-lg">
          We envision a world where AI and Web3 converge to create a
          decentralized and intelligent ecosystem. We envision a world where AI
          and Web3...
=======
        <p className="text-[#8D8A8A]">
        A hub for passionate minds dedicated to exploring and advancing artificial intelligence. Our platform fosters collaboration, learning, and innovation, bringing together individuals from all levels of expertise. Join us to connect, share ideas, and be at the forefront of AI future.
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
        </p>
      </div>

      {/* Hackathon Details Section */}
      <div className="mb-4 lg:ml-12 md:ml-6 ml-4">
<<<<<<< HEAD
        <h2 className="text-2xl font-bold mb-2 text-[#4C5661]">Hackathon Details</h2>
        <p className="text-[#8D8A8A] text-sm md:text-base lg:text-lg">
          Venue - Parul University - 109-Seminar Hall, CV Raman building, Parul
          University
        </p>
        <ul className="list-disc pl-5 text-[#8D8A8A] text-sm md:text-base lg:text-lg">
          <li>10:00 AM - Arrival</li>
          <li>10:30 AM - Opening</li>
          <li>11:00 AM - Introduction to Web3 & The Graph Workshop</li>
          <li>12:15 PM - Lunch</li>
          <li>1:15 PM - Workshop on "Full Stack" DApp Development</li>
=======
        <h2 className="text-2xl font-bold mb-2 text-[#4C5661]">Hackathon Objective</h2>
        <p className="text-[#8D8A8A]">
          Venue - Parul University - Update Forthcoming
        </p>
        <ul className="list-disc pl-5 text-[#8D8A8A]">
          <li>Fostering Innovation in AI Skill</li>
          <li>Development and Learning</li>
          <li>Promoting Collaboration and Teamwork</li>
          <li>Building Awareness of AI's Societal Impact</li>
          <li>Encouraging Entrepreneurship</li>
          <li>Advancing AI Research and Innovation</li>
          <li>Advancing AI Research and Innovation</li>
>>>>>>> 14225cc42706323b56a8815ee5a6e4fa5f5bab92
        </ul>
      </div>

      {/* Venue and Necessities Section */}
      <div className="justify-items-start lg:ml-12 mb-2 md:ml-6 md:mb-6 lg:mb-2 ml-4">
        <h2 className="text-2xl font-bold text-[#4C5661]">Venue & Necessities</h2>
        <p className="text-[#8D8A8A] text-sm md:text-base lg:text-lg">GM Builders! 🎉</p>
      </div>
    </div>
  );
};

export default AIandML;
