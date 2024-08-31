import React from "react";

const SeminarCard = () => {
  const SeminarInfo = [
    {
      title: "Seminar 1",
      date: "23rd March 2024",
      time: "6.00pm IST",
      desc: " We envision a world where AI and Web3 converge to create adecentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/Eevent.png",
    },
    {
      title: "Seminar 2",
      date: "23rd March 2024",
      time: "6.00pm IST",
      desc: " We envision a world where AI and Web3 converge to create adecentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/Eevent.png",
    },
    {
      title: "Seminar 3",
      date: "23rd March 2024",
      time: "6.00pm IST",
      desc: " We envision a world where AI and Web3 converge to create adecentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/Eevent.png",
    },
    {
      title: "Seminar 4",
      date: "23rd March 2024",
      time: "6.00pm IST",
      desc: " We envision a world where AI and Web3 converge to create adecentralized and intelligent ecosystem. We envision a world where AI and Web3.",
      imgsrc: "/Eevent.png",
    },
  ];
  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4">
      {SeminarInfo.map((value, index) => (
        <div
          key={index}
          className="bg-white rounded-[30px] shadow-lg p-6 relative min-w-[350px] w-full sm:w-[48%] lg:w-[30%] flex-grow " // transition-transform transform hover:scale-105
        >
          {/* Event Title and Date */}
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">
              {value.title}
            </h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {value.date}
              <br />
              {value.time}
            </p>
          </div>

          {/* Event Description */}
          <p className="mt-4 text-[#8D8A8A] montserrat font-medium text-sm lg:text-base">
            {value.desc}
          </p>

          {/* Event Image and Register Button */}
          <div className="relative mt-6">
            <img
              src={value.imgsrc}
              alt="Event"
              className="rounded-[20px] w-full h-auto object-cover"
            />
            <button className="absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base">
              Register
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeminarCard;
