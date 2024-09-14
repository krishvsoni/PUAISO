import React, { useEffect, useState } from "react";
import axios from "axios";

const NotificationCard = () => {
  const [notificationData, setNotificationData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch the uniqueID from localStorage
  const uniqueID = localStorage.getItem('uniqueID');

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!uniqueID) {
        console.error("UniqueID not found. Please log in.");
        setError("UniqueID not found. Please log in.");
        setLoading(false);
        return;
      }

      try {
        // Fetch notifications by uniqueID
        const response = await axios.get(`/api/user/notifications/${uniqueID}`, {
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'Expires': '0'
          }
        });

        if (response.status === 200) {
          const registeredEvents = response.data;
          console.log("Fetched notifications:", registeredEvents); // Debugging

          // Format the data to fit the notification card
          const eventNotifications = registeredEvents.map((event) => ({
            imgsrc: "/notifyphoto.png",
            title: `You registered for ${event.eventId.eventTitle}`,
            desc: `Event Date: ${new Date(event.eventDate).toLocaleDateString()} at ${event.eventId.eventTime}`,
          }));

          setNotificationData(eventNotifications);
        } else {
          setError("Unexpected response status: " + response.status);
        }
      } catch (error) {
        console.error("Error fetching notifications", error.response || error.message || error);
        setError("Error fetching notifications.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [uniqueID]);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      {notificationData.length === 0 ? (
        <p>No notifications yet.</p>
      ) : (
        notificationData.map((value, index) => (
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
                value={value.desc}
                readOnly
              />
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default NotificationCard;
