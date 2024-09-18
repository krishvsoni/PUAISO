import { useEffect, useState } from "react";
import { get } from '../../../utils/API';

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
        // Use the 'get' function to make the API request
        const response = await get(`/api/user/notifications/${uniqueID}`, {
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
            id: event._id, // Unique identifier
            imgsrc: "/notifyphoto.png",
            title: `You registered for ${event.eventId?.eventTitle || event.eventTitle}`, // Fallback to eventTitle if eventId is null
            desc: `Event Date: ${new Date(event.eventDate).toLocaleDateString()} at ${event.eventId?.eventTime || 'TBD'}`, // Fallback to 'TBD' if eventTime is not available
          }));

          setNotificationData(eventNotifications);
        } else {
          setError("Unexpected response status: " + response.status);
        }
      } catch (error) {
        console.error("Error fetching notifications:", {
          message: error.message,
          response: error.response ? {
            status: error.response.status,
            data: error.response.data
          } : "No response data"
        });
        setError("Error fetching notifications. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [uniqueID]);

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div 
      style={{ 
        maxHeight: '600px', 
        overflowY: 'scroll', 
        backgroundColor: 'transparent', 
        scrollbarWidth: "thin", /* For Firefox */ 
        scrollbarColor: "#4b7bec transparent" /* For Firefox */
      }}
      className="p-4"
    >
      {error && <p className="text-red-500 text-center">{error}</p>}
      {notificationData.length === 0 ? (
        <p className="text-center">No notifications yet.</p>
      ) : (
        <div className="space-y-4">
          {notificationData.map((value) => (
            <div 
              className="flex items-start p-3 border border-gray-200 bg-white bg-opacity-70 rounded-lg shadow-sm relative" 
              key={value.id}
              style={{
                marginBottom: '20px',
                backgroundColor: 'white',
                padding: '15px',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', // Add a shadow for better visual separation
              }}
            >
              <div className="flex-grow">
                <h3 className="text-sm font-semibold text-gray-800">{value.title}</h3>
                <p className="text-gray-600 mt-1 text-xs">{value.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationCard;
