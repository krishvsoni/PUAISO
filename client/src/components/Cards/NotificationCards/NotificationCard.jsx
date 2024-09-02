import React, { useEffect, useState } from "react";
import axios from "axios";

const NotificationCard = ({ userId }) => {
  const [notificationData, setNotificationData] = useState([
    {
      imgsrc: "/notifyphoto.png",
      title: "Upcoming Events & Workshops",
      desc: "Check out the latest upcoming events and workshops!",
    },
    {
      imgsrc: "/notifyphoto.png",
      title: "Premium Membership",
      desc: "Premium Membership coming soon. Stay tuned for exclusive benefits!",
    },
  ]);

  // Fetch registered events
  useEffect(() => {
    const fetchRegisteredEvents = async () => {
      try {
        const response = await axios.get(`/api/user/notifications/${userId}`);
        const registeredEvents = response.data;

        const eventNotifications = registeredEvents.map((event) => ({
          imgsrc: "/notifyphoto.png",
          title: `You registered for ${event.eventTitle}`,
          desc: `Event Date: ${new Date(event.eventDate).toLocaleDateString()} at ${event.eventTime}`,
        }));

        setNotificationData((prevData) => [...prevData, ...eventNotifications]);
      } catch (error) {
        console.error("Error fetching notifications", error);
      }
    };

    fetchRegisteredEvents();
  }, [userId]);

  return (
    <>
      {notificationData.map((value, index) => (
        <div className="flex" key={index}>
          <img
            src={value.imgsrc}
            alt="Notification Avatar"
            className="w-20 h-20 rounded-full mr-4"
          />
          <div className="flex-grow">
            <h3 className="text-[#3E3F4E] outfit">{value.title}</h3>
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
