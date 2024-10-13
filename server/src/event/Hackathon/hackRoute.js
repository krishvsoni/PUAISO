import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { config as configDotenv } from "dotenv";
import { Hackathon, Team } from "./schema.js";
import { sendHackathonRegistrationEmail, sendTeamJoinNotificationEmail } from "./mailer.js";
import { User } from "../../server.js";

configDotenv(); // Loads environment variables

// Middleware for authentication
const authenticate = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

const router = express.Router();
router.use(bodyParser.json());

// Helper functions
const generateUniqueId = (title) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${title.replace(/\s+/g, "-").toLowerCase()}-${randomPart}`;
};

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const generateTeamCode = (teamName) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${teamName.replace(/\s+/g, "").toUpperCase()}-${randomPart}`;
};

const validateHackathon = (req, res) => {
  const { title, description, location, time, submissionDeadline } = req.body;
  if (!title || !description || !location || !time || !submissionDeadline) {
    return res.status(400).json({ message: "Missing required fields" });
  }
};

// Admin creates a hackathon
router.post("/admin/create-hackathon", async (req, res) => {
  validateHackathon(req, res);

  const { title, description, location, time, details, submissionDeadline, instructions } = req.body;
  const hackathonId = generateUniqueId(title);

  try {
    const newHackathon = new Hackathon({
      hackathonId,
      title,
      description,
      location,
      time,
      details,
      submissionDeadline,
      instructions,
    });

    await newHackathon.save();
    res.status(201).json({ message: "Hackathon created successfully", hackathonId });
  } catch (error) {
    console.error("Error creating hackathon:", error);
    res.status(500).json({ message: "Error creating hackathon", error: error.message });
  }
});

// Get all teams for a hackathon
router.get("/get-teams/:hackathonId", async (req, res) => {
  const { hackathonId } = req.params;

  try {
    const teams = await Team.find({ hackathonId });
    res.status(200).json(teams);
  } catch (error) {
    console.error("Error getting teams:", error);
    res.status(500).json({ message: "Error getting teams", error: error.message });
  }
});

// Create a team
router.post("/create-team", async (req, res) => {
  const { teamName, teamLeaderId, hackathonId, teamSize, category } = req.body;
  const teamId = generateUniqueId(teamName);
  const teamCode = generateTeamCode(teamName);

  try {
    const user = await User.findOne({ uniqueID: teamLeaderId });
    if (!user) {
      return res.status(400).json({ message: "Invalid team leader ID or you haven't registered" });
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
    res.status(201).json({ message: "Team created successfully", teamId, teamCode });
  } catch (error) {
    console.error("Error creating team:", error);
    res.status(500).json({ message: "Error creating team", error: error.message });
  }
});

// Join a team
router.post("/join-team", authenticate, async (req, res) => {
  const { teamCode } = req.body;
  const userId = req.userId;

  try {
    const team = await Team.findOne({ teamCode });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    const user = await User.findOne({ uniqueID: userId });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const existingTeam = await Team.findOne({ hackathonId: team.hackathonId, "members.name": userId });
    if (existingTeam) {
      return res.status(400).json({ message: "User is already in a team for this hackathon" });
    }

    const newMember = { name: user.name, email: user.email, phone: user.phone, role: "Hacker" };
    team.members.push(newMember);
    await team.save();

    await sendTeamJoinNotificationEmail(newMember, team);

    res.status(200).json(newMember);
  } catch (error) {
    console.error("Error joining team:", error);
    res.status(500).json({ message: "Error joining team", error: error.message });
  }
});

// Register a team for a hackathon
router.post("/register-team", async (req, res) => {
  const { teamId, pptLink } = req.body;

  if (!teamId || !pptLink) {
    return res.status(400).json({ message: "Missing teamId or pptLink" });
  }

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.members.length === 0) {
      return res.status(400).json({ message: "Team has no members" });
    }

    team.pptLink = pptLink;
    await team.save();

    await User.updateMany(
      { uniqueID: { $in: team.members.map(member => member.name) } },
      { $set: { applicationStatus: "under review" } }
    );

    await sendHackathonRegistrationEmail(team);

    res.status(200).json({ message: "Team registered successfully" });
  } catch (error) {
    console.error("Error registering team:", error);
    res.status(500).json({ message: "Error registering team", error: error.message });
  }
});

// Delete a team
router.delete("/delete-team", authenticate, async (req, res) => {
  const { teamId } = req.body;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamLeaderId !== req.userId) {
      return res.status(403).json({ message: "Only the team leader can delete the team" });
    }

    await Team.deleteOne({ teamId });
    res.status(200).json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("Error deleting team:", error);
    res.status(500).json({ message: "Error deleting team", error: error.message });
  }
});

// Leave a team
router.post("/leave-team", authenticate, async (req, res) => {
  const { teamId } = req.body;
  const userId = req.userId;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    const memberIndex = team.members.findIndex(member => member.name === userId);
    if (memberIndex === -1) {
      return res.status(404).json({ message: "User is not part of the team" });
    }

    if (team.teamLeaderId === userId) {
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

// Remove a member from the team
router.post("/remove-member", authenticate, async (req, res) => {
  const { teamId, memberId } = req.body;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamLeaderId !== req.userId) {
      return res.status(403).json({ message: "Only the team leader can remove members" });
    }

    const memberIndex = team.members.findIndex(member => member.name === memberId);
    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in the team" });
    }

    team.members.splice(memberIndex, 1);
    await team.save();

    res.status(200).json({ message: "Member removed from the team successfully" });
  } catch (error) {
    console.error("Error removing member:", error);
    res.status(500).json({ message: "Error removing member", error: error.message });
  }
});

export default router;
