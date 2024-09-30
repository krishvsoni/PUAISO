<<<<<<< HEAD
import express from 'express';
import bodyParser from 'body-parser';
import jwt from 'jsonwebtoken';
import { Hackathon, Team } from './schema.js';
import { sendHackathonRegistrationEmail } from './mailer.js';
import mongoose from 'mongoose';
import { User } from '../../server.js';

=======
import express from "express";
import bodyParser from "body-parser";
import { Hackathon, Team } from "./schema.js";
import { sendHackathonRegistrationEmail } from "./mailer.js";
import mongoose from "mongoose";
import { User } from "../../server.js";
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147
const router = express.Router();
const { ObjectId } = mongoose.Types;

router.use(bodyParser.json());

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key_here';

const validateJWT = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ message: 'Access denied, token missing' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: 'Invalid token' });
    }
};

const generateUniqueId = (title) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${title.replace(/\s+/g, "-").toLowerCase()}-${randomPart}`;
};

const generateTeamCode = (teamName) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${teamName.replace(/\s+/g, "").toUpperCase()}-${randomPart}`;
};

<<<<<<< HEAD
const validateHackathon = (req, res, next) => {
    const { title, description, location, time, submissionDeadline } = req.body;
    if (!title || !description || !location || !time || !submissionDeadline) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
    next();
};

router.post('/create-hackathon', validateJWT, validateHackathon, async (req, res) => {
    const { title, description, location, time, details, submissionDeadline, instructions } = req.body;
    const hackathonId = generateUniqueId(title);
=======
const validateHackathon = (req, res) => {
  const { title, description, location, time, submissionDeadline } = req.body;
  if (!title || !description || !location || !time || !submissionDeadline) {
    return res.status(400).json({ message: "Missing required fields" });
  }
};

router.post("/create-hackathon", async (req, res) => {
  validateHackathon(req, res);

  const {
    title,
    description,
    location,
    time,
    details,
    submissionDeadline,
    instructions,
  } = req.body;
  const hackathonId = generateUniqueId(title);
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147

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
    res
      .status(201)
      .json({ message: "Hackathon created successfully", hackathonId });
  } catch (error) {
    console.error("Error creating hackathon:", error);
    res
      .status(500)
      .json({ message: "Error creating hackathon", error: error.message });
  }
});

<<<<<<< HEAD
router.get('/get-teams/:hackathonId', validateJWT, async (req, res) => {
    const { hackathonId } = req.params;
=======
router.get("/get-teams/:hackathonId", async (req, res) => {
  const { hackathonId } = req.params;
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147

  try {
    const teams = await Team.find({ hackathonId }).populate("members.userId");
    res.status(200).json(teams);
  } catch (error) {
    console.error("Error getting teams:", error);
    res
      .status(500)
      .json({ message: "Error getting teams", error: error.message });
  }
});

<<<<<<< HEAD
router.post('/create-team', validateJWT, async (req, res) => {
    const { teamName, hackathonId } = req.body;
    const teamLeaderId = req.user.userId;
=======
router.post("/create-team", async (req, res) => {
  const { teamName, teamLeaderId, hackathonId, teamSize, category } = req.body;
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147

  const teamId = generateUniqueId(teamName);
  const teamCode = generateTeamCode(teamName);

<<<<<<< HEAD
    const teamLeader = await User.findById(teamLeaderId);
    if (!teamLeader) {
        return res.status(404).json({ message: 'Team leader not found' });
    }

    const teamId = generateUniqueId(teamName);
    const teamCode = generateTeamCode(teamName);

    try {
        const newTeam = new Team({
            teamId,
            teamName,
            hackathonId: new ObjectId(hackathonId),
            teamLeaderId: new ObjectId(teamLeaderId),
            teamCode,
            members: [{ userId: new ObjectId(teamLeaderId), role: 'Captain' }],
        });

        await newTeam.save();

        // Update user's hackathons array
        await User.findByIdAndUpdate(teamLeaderId, {
            $push: { 
                hackathons: {
                    hackathonId: new ObjectId(hackathonId),
                    teamId: newTeam._id,
                    role: 'Captain'
                }
            }
        });

        res.status(201).json({ message: 'Team created successfully', teamId, teamCode });
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ message: 'Error creating team', error: error.message });
    }
});

router.post('/join-team', validateJWT, async (req, res) => {
    const { teamCode } = req.body;
    const userId = req.user.userId;

    if (!mongoose.isValidObjectId(userId)) {
        return res.status(400).json({ message: 'Invalid userId' });
    }

    const user = await User.findById(userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    try {
        const team = await Team.findOne({ teamCode });
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const existingMember = team.members.find(member => member.userId.toString() === userId);
        if (existingMember) {
            return res.status(400).json({ message: 'User is already part of the team' });
        }

        team.members.push({ userId: new ObjectId(userId), role: 'Hacker' });
        await team.save();

        // Update user's hackathons array
        await User.findByIdAndUpdate(userId, {
            $push: { 
                hackathons: {
                    hackathonId: team.hackathonId,
                    teamId: team._id,
                    role: 'Hacker'
                }
            }
        });

        res.status(200).json({ message: 'Joined team successfully' });
    } catch (error) {
        console.error('Error joining team:', error);
        res.status(500).json({ message: 'Error joining team', error: error.message });
=======
  // console.log(te);

  if (!teamId) {
    return res
      .status(400)
      .json({ message: "Failed to generate a unique team ID" });
  }

  try {
    const newTeam = new Team({
      teamId,
      teamName,
      hackathonId,
      teamLeaderId,
      teamSize,
      category,
      members: [{ userId: teamLeaderId, role: "Captain" }],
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

router.post("/join-team", async (req, res) => {
  const { teamCode, userId } = req.body;

  try {
    const team = await Team.findOne({ teamCode });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147
    }

    const existingMember = team.members.find(
      (member) => member.userId.toString() === userId
    );
    if (existingMember) {
      return res
        .status(400)
        .json({ message: "User is already part of the team" });
    }

    team.members.push({ userId: new ObjectId(userId), role: "Hacker" });
    await team.save();

    res.status(200).json({ message: "Joined team successfully" });
  } catch (error) {
    console.error("Error joining team:", error);
    res
      .status(500)
      .json({ message: "Error joining team", error: error.message });
  }
});

<<<<<<< HEAD
router.post('/register-team', validateJWT, async (req, res) => {
    const { teamId } = req.body;
=======
router.post("/register-team", async (req, res) => {
  const { teamId } = req.body;
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147

  if (!teamId) {
    return res.status(400).json({ message: "Missing teamId" });
  }

  try {
    const team = await Team.findOne({ teamId }).populate("members.userId");
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

<<<<<<< HEAD
    try {
        const team = await Team.findOne({ teamId }).populate('members.userId');
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        if (team.members.length === 0) {
            return res.status(400).json({ message: 'Team has no members' });
        }

        await sendHackathonRegistrationEmail(team);
        res.status(200).json({ message: 'Team registered successfully' });
    } catch (error) {
        console.error('Error registering team:', error);
        res.status(500).json({ message: 'Error registering team', error: error.message });
=======
    if (team.members.length === 0) {
      return res.status(400).json({ message: "Team has no members" });
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147
    }

    await sendHackathonRegistrationEmail(team);

    res.status(200).json({ message: "Team registered successfully" });
  } catch (error) {
    console.error("Error registering team:", error);
    res
      .status(500)
      .json({ message: "Error registering team", error: error.message });
  }
});

export default router;