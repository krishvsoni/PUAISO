import React from "react";

const NotificationCard = () => {
  const notificationdata = [
    {
      imgsrc: "/notifyphoto.png",
      title: "Title 1",
      desc: "info will be displayed here",
    },
    {
      imgsrc: "/notifyphoto.png",
      title: "Title 2",
      desc: "info will be displayed here",
    },
    {
      imgsrc: "/notifyphoto.png",
      title: "Title 3",
      desc: "info will be displayed here",
    },
  ];
  return (
    <>
      {notificationdata.map((value, index) => (
        <div className="flex" key={index}>
          <img
            src={value.imgsrc}
            alt="Notification Avatar"
            className="w-20 h-20 rounded-full mr-4"
          />
          <div className="flex-grow">
            <h3 className="text-[3E3F4E] outfit">{value.title}</h3>
            <input
              type="text"
              className="border border-gray-300 rounded-[15px] p-3 text-[#D9D9D9] inter shadow-lg w-full mt-2 lg:w-[520px]"
              defaultValue={value.desc}
              readOnly
            />
          </div>
        </div>
      ))}
    </>
  );
};

export default NotificationCard;
