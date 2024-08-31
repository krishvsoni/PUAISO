import React from "react";

const AnnouncementCard = () => {
  const announcementdata = [
    {
      title: "Announcement 1",
      desc: "Join a vibrant community of innovators, access state-of-the-art facilities, and connect with industry leaders. Our comprehensive programs prepare you for exciting opportunities.",
    },
    {
      title: "Announcement 2",
      desc: "Join a vibrant community of innovators, access state-of-the-art facilities, and connect with industry leaders. Our comprehensive programs prepare you for exciting opportunities.",
    },
  ];
  return (
    <>
      {announcementdata.map((value, index) => (
        <div className="flex flex-col justify-center h-full" key={index}>
          <h2 className="text-lg font-bold inter text-[#3E3F4E] mb-4">{value.title}</h2>
          <p className="text-[#000005] text-opacity-60 outfit font-semibold text-md mb-4">{value.desc}</p>
          <div className="border-t border-black border-opacity-60 mt-4"></div>
        </div>
      ))}
    </>
  );
};

export default AnnouncementCard;
