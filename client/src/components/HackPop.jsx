import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get } from "../utils/API";

const HackPop = () => {
  const [hackathon, setHackathon] = useState(null);

  useEffect(() => {
    get("/api/hackathon")  // Adjust according to your server-side route prefix
      .then((response) => setHackathon(response.data)) // Axios handles JSON parsing automatically
      .catch((error) =>
        console.error("Error fetching hackathon details:", error)
      );
  }, []);
  

  if (!hackathon) return <p>Loading...</p>;

  return (
    <div className="space-y-2">
      <div className="font-bold outfit">
        <h1>Upcoming Hackathon</h1>
      </div>
      <div className="inter">
        <h2>{hackathon.title}</h2>
        <p>{hackathon.description}</p>
        <p>Location: {hackathon.location}</p>
        <p>Date: {hackathon.time}</p>
        <p>Submission Deadline: {hackathon.submissionDeadline}</p>
        <p>{hackathon.instructions}</p>
        <p className="relative inline-block transition-transform duration-300 ease-in-out hover:scale-110 underline"><Link to="/teamup">Register Now</Link></p>
      </div>
    </div>
  );
};

export default HackPop;
