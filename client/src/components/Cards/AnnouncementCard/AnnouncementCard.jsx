import React, { useState, useEffect } from "react";
import axios from "axios";

const AnnouncementCard = () => {
  const [announcementData, setAnnouncementData] = useState([]); // Initial state as an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/api/announcements")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setAnnouncementData(response.data); // Ensure data is an array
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
    return <p>Loading...</p>; // Optional: show a loading indicator
  }

  if (error) {
    return <p>{error}</p>; // Optional: show an error message
  }

  return (
    <>
      {announcementData.map((value, index) => (
        <div className="flex flex-col justify-center h-full" key={index}>
          <h2 className="text-lg font-bold inter text-[#3E3F4E] mb-4">
            {value.eventTitle}
          </h2>
          <p className="text-[#000005] text-opacity-60 outfit font-semibold text-md mb-4">
            {value.eventDescription}
          </p>
          <p className="text-[#000005] text-opacity-60 outfit font-semibold text-md mb-4">
            Date: {new Date(value.eventDate).toLocaleDateString()}
          </p>
          <div className="border-t border-black border-opacity-60 mt-4"></div>
        </div>
      ))}
    </>
  );
};

export default AnnouncementCard;
