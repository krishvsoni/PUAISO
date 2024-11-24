import  { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { get } from "../utils/API";

const HackPop = () => {
  const [hackathon, setHackathon] = useState(null);
  const [teamLeaderId, setTeamLeaderId] = useState(null);
  const navigate = useNavigate();

  const fetchProfileDetails = async () => {
    try {
      const response = await get("/api/profile");
      const { uniqueID } = response.data;
      fetchTeamDetails(uniqueID);
    } catch (error) {
      console.error("Error fetching profile details:", error);
    }
  };

  const fetchTeamDetails = async (uniqueID) => {
    try {
      const response = await get(`/api/team-details-by-participant/${uniqueID}`);
      if (response.status === 200) {
        setTeamLeaderId(response.data.teamLeaderId);
      }
    } catch (error) {
      console.error("Error fetching team details:", error);
    }
  };
  useEffect(() => {
    fetch("http://localhost:3000/api/hackathon")
      .then((response) => response.json())
      .then((data) => setHackathon(data))
      .catch((error) =>
        console.error("Error fetching hackathon details:", error)
      );

      fetchProfileDetails();
  }, []);
  

  if (!hackathon) return <p>Loading...</p>;


  const handleHackathonClick = () => {
    if (teamLeaderId) {
      navigate(`/hackathondetails/${teamLeaderId}`);
    } else {
      navigate("/teamup");
    }
  };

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
        <p className="relative inline-block transition-transform duration-300 ease-in-out hover:scale-110 underline" onClick={handleHackathonClick}>Register Now</p>
      </div>
    </div>
  );
};

export default HackPop;
