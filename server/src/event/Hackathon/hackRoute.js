import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { config as configDotenv } from "dotenv";
import { Team, Hackathon } from "./schema.js";
import { sendHackathonRegistrationEmail, sendTeamJoinNotificationEmail } from "./mailer.js";
import { User } from "../../server.js";

configDotenv();

const authenticate = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.uniqueID = decoded.uniqueID; 
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const router = express.Router();
router.use(bodyParser.json());

const hackathonDetails = {
  hackathonId: "techfest-2024",
  title: "TechFest 2024",
  description: "Annual college tech hackathon.",
  location: "Online",
  time: "2024-11-15",
  details: "Hackathon focused on AI, Blockchain, and Cloud technologies.",
  submissionDeadline: "2024-11-20",
  instructions: "Submit a PPT and code repository link."
};

// Save hackathon details to the database
const saveHackathonDetails = async () => {
  try {
    let hackathon = await Hackathon.findOne({ hackathonId: hackathonDetails.hackathonId });
    if (hackathon) {
      // If hackathon exists, update it
      hackathon = Object.assign(hackathon, hackathonDetails);
    } else {
      // If hackathon does not exist, create a new one
      hackathon = new Hackathon(hackathonDetails);
    }
    await hackathon.save();
    console.log("Hackathon details saved successfully");
  } catch (error) {
    console.error("Error saving hackathon details:", error);
  }
};

// Call the function to save hackathon details
saveHackathonDetails();

const generateUniqueId = (title) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${title.replace(/\s+/g, "-").toLowerCase()}-${randomPart}`;
};

const generateTeamCode = (teamName) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${teamName.replace(/\s+/g, "").toUpperCase()}-${randomPart}`;
};

router.post("/create-team", async (req, res) => {
  const { teamName, teamLeaderId, teamSize, category } = req.body;
  const teamId = generateUniqueId(teamName);
  const teamCode = generateTeamCode(teamName);
  const { hackathonId } = hackathonDetails;

  try {
    const user = await User.findOne({ uniqueID: teamLeaderId });
    if (!user) {
      return res
        .status(400)
        .json({ message: "Invalid team leader ID or you haven't register" });
    }

    const newTeam = new Team({
      teamId,
      teamName,
      hackathonId,
      teamLeaderId,
      teamSize,
      category,
      members: [{ name: teamLeaderId, role: "Captain" }],
      teamCode,
    });

    await newTeam.save();
    res
      .status(201)
      .json({ message: "Team created successfully", teamId, teamCode });
  } catch (error) {
    console.error("Error creating team:", error);
    res
      .status(500)
      .json({ message: "Error creating team", error: error.message });
  }
});

// Join a team
router.post("/join-team", async (req, res) => {
  const { teamCode, uniqueID, name, email, phone } = req.body;

  try {
    const team = await Team.findOne({ teamCode });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    const isMemberExists = team.members.some(member => member.uniqueID === uniqueID || member.email === email);
    if (isMemberExists) {
      return res.status(400).json({ message: "User is already a member of the team" });
    }

    const newMember = { uniqueID, name, email, phone, role: "Hacker" };
    team.members.push(newMember);
    await team.save();

    await sendTeamJoinNotificationEmail(newMember, team);

    res.status(200).json(newMember);
  } catch (error) {
    console.error("Error joining team:", error);
    res.status(500).json({ message: "Error joining team", error: error.message });
  }
});

// Delete a team
router.delete("/delete-team", async (req, res) => {
  const { teamId } = req.body;
  const { hackathonId } = hackathonDetails;

  try {
    const team = await Team.findOne({ teamId, hackathonId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamLeaderId !== req.body.uniqueID) { 
      return res.status(403).json({ message: "Only the team leader can delete the team" });
    }

    await Team.deleteOne({ teamId, hackathonId });
    res.status(200).json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("Error deleting team:", error);
    res.status(500).json({ message: "Error deleting team", error: error.message });
  }
});

// Leave a team
router.post("/leave-team", async (req, res) => {
  const { teamId, email } = req.body;
  const uniqueID = req.uniqueID;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    const memberIndex = team.members.findIndex(member => member.uniqueID === uniqueID && member.email === email);
    if (memberIndex === -1) {
      return res.status(404).json({ message: "User is not part of the team" });
    }

    if (team.teamLeaderId === uniqueID) {
      return res.status(403).json({ message: "Team leader cannot leave the team. You must delete the team instead." });
    }

    team.members.splice(memberIndex, 1);
    await team.save();

    res.status(200).json({ message: "You have successfully left the team" });
  } catch (error) {
    console.error("Error leaving team:", error);
    res.status(500).json({ message: "Error leaving team", error: error.message });
  }
});

router.post("/remove-member", async (req, res) => {
  const { teamId, email, uniqueID } = req.body; // Get uniqueID from request body

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if the provided uniqueID is the team leader's ID
    if (team.teamLeaderId !== uniqueID) {
      return res.status(403).json({ message: "Only the team leader can remove members" });
    }

    // Find the member to be removed
    const memberIndex = team.members.findIndex(member => member.email === email);
    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in the team" });
    }

    // Remove the member from the team
    team.members.splice(memberIndex, 1);
    await team.save();

    res.status(200).json({ message: "Member removed from team" });
  } catch (error) {
    console.error("Error removing member:", error);
    res.status(500).json({ message: "Error removing member", error: error.message });
  }
});


export default router;