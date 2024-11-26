import { useState, useEffect } from "react";
import { get } from "../../../utils/API";

const AnnouncementCard = () => {
  const [announcementData, setAnnouncementData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    get("/api/announcements")
    
      .then((response) => {
        if (Array.isArray(response.data)) {
          setAnnouncementData(response.data);
        } else {
          console.error("Unexpected response data format", response.data);
          setError("Unexpected response data format");
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error("There was an error fetching the announcements!", error);
        setError("There was an error fetching the announcements!");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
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
      <div className="announcement-container">
        {announcementData.slice(0, 3).map((value, index) => (
          <div
            className="announcement-card flex flex-col justify-center"
            key={index}
            style={{
              marginBottom: '20px',
              backgroundColor: 'white',
              padding: '15px',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', // Add a shadow for better visual separation
            }}
          >
            <h2 className="text-lg font-bold text-[#3E3F4E] mb-4">
              {value.eventTitle}
            </h2>
            <p className="text-[#000005] text-opacity-60 font-semibold text-md mb-4">
              {value.eventDescription}
            </p>
            <p className="text-[#000005] text-opacity-60 font-semibold text-md mb-4">
              Date: {new Date(value.eventDate).toLocaleDateString()}
            </p>
            <div className="border-t border-black border-opacity-60 mt-4"></div>
          </div>
        ))}
      </div>
      {announcementData.length > 3 && (
        <div className="scrollable-section">
          {announcementData.slice(3).map((value, index) => (
            <div
              className="announcement-card flex flex-col justify-center"
              key={index}
              style={{
                marginBottom: '20px',
                backgroundColor: 'white',
                padding: '15px',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', // Add a shadow for better visual separation
              }}
            >
              <h2 className="text-lg font-bold text-[#3E3F4E] mb-4">
                {value.eventTitle}
              </h2>
              <p className="text-[#000005] text-opacity-60 font-semibold text-md mb-4">
                {value.eventDescription}
              </p>
              <p className="text-[#000005] text-opacity-60 font-semibold text-md mb-4">
                Date: {new Date(value.eventDate).toLocaleDateString()}
              </p>
              <div className="border-t border-black border-opacity-60 mt-4"></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnnouncementCard;
