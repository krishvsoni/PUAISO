import React from "react";

const HistoryCard = () => {
  const historydata = [
    {
      title: "Event 1",
      Date: "23rd March 2024",
      location: "Central Auditorium",
      desc: "We envision a world where AI and Web3 converge to create a decentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/hevent1.png",
    },
    {
      title: "Workshop 1",
      Date: "23rd March 2024",
      location: "Central Auditorium",
      desc: "We envision a world where AI and Web3 converge to create a decentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/hworks1.png",
    },
    {
      title: "Seminar 1",
      Date: "23rd March 2024",
      location: "Central Auditorium",
      desc: "We envision a world where AI and Web3 converge to create a decentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/hseminar1.png",
    },
  ];
  return (
    <>
      {historydata.map((value, index) => (
        <div
          className="relative flex flex-col lg:flex-row bg-blue-100 rounded-[40px] shadow-lg overflow-hidden p-4"
          key={index}
        >
          <img
            src={value.imgsrc} // Replace with your actual image
            alt="Event 1"
            className="w-full lg:w-1/3 md:h-[200px] lg:h-[300px] object-cover p-1 lg:p-6"
          />
          <div className="w-full lg:w-2/3 p-6 lg:p-12 relative inline-block transition-transform duration-300 ease-in-out hover:scale-105">
            {/* Date and Location in Top Right */}
            <div className="absolute top-[250px] right-[20px] lg:top-[50px] lg:right-[80px] flex flex-col items-end justify-center">
              <span className="text-[#8D8A8A] montserrat font-semibold text-sm lg:text-base">
                {value.Date}
              </span>
              <span className="text-[#8D8A8A] montserrat font-semibold text-sm lg:text-base">
                {value.location}
              </span>
            </div>

            {/* Heading and Text */}
            <div className=" lg:mt-[60px]">
              {" "}
              {/* Margin added to avoid overlap with date */}
              <h2 className="text-[24px] lg:text-[40px] text-black outfit mb-2 text-left">
                {value.title}
              </h2>
              <p className="text-[#8D8A8A] montserrat font-medium mb-4 text-left lg:text-lg">
                {value.desc}
              </p>
            </div>
            <div className="absolute bottom-[20px] right-[20px] lg:bottom-[20px] lg:right-[60px]">
              <img
                src="/hdownload.png" // Replace with your actual download icon image
                alt="Download"
                className="w-[30px] h-[30px] lg:w-[50px] lg:h-[50px] cursor-pointer"
              />
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default HistoryCard;
