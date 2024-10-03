import express from "express";
import bodyParser from "body-parser";
import { Hackathon, Team } from "./schema.js";
import { sendHackathonRegistrationEmail, sendTeamJoinNotificationEmail} from "./mailer.js";
import mongoose from "mongoose";
import { User } from "../../server.js";
import jwt from 'jsonwebtoken';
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

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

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

router.get("/get-teams/:hackathonId", async (req, res) => {
  const { hackathonId } = req.params;

  try {
    const teams = await Team.find({ hackathonId });
    res.status(200).json(teams);
  } catch (error) {
    console.error("Error getting teams:", error);
    res
      .status(500)
      .json({ message: "Error getting teams", error: error.message });
  }
});

router.post("/create-team", async (req, res) => {
  const { teamName, teamLeaderId, hackathonId, teamSize, category } = req.body;

  const teamId = generateUniqueId(teamName);
  const teamCode = generateTeamCode(teamName);

  // console.log(te);

  if (!teamId) {
    return res
      .status(400)
      .json({ message: "Failed to generate a unique team ID" });
  }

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

///////////////

// New route to get team details by user ID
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
  
  
  // new route to get team details by team code
  router.get("/get-team-by-code/:teamCode", async (req, res) => {
    const { teamCode } = req.params;
  
    try {
      const team = await Team.findOne({ teamCode });
      if (!team) {
        return res.status(404).json({ message: "Team not found" });
      }
      res.status(200).json(team);
    } catch (error) {
      console.error("Error fetching team details:", error);
      res.status(500).json({ message: "Error fetching team details", error: error.message });
    }
  });
  
////


router.post("/join-team", async (req, res) => {
    const { teamCode, name, email, phone } = req.body;
  
    try {
      const team = await Team.findOne({ teamCode });
      if (!team) {
        return res.status(404).json({ message: "Team not found" });
      }
  
      const newMember = { name, email, phone, role: "Hacker" };
      team.members.push(newMember);
      await team.save();
  
      await sendTeamJoinNotificationEmail(newMember, team);

      res.status(200).json(newMember);
    } catch (error) {
      console.error("Error joining team:", error);
      res.status(500).json({ message: "Error joining team", error: error.message });
    }
  });


/////
router.post("/validate-team-code", validateJWT, async (req, res) => {
    const { teamCode } = req.body;
  
    try {
      const team = await Team.findOne({ teamCode });
      if (!team) {
        return res.status(404).json({ message: "Invalid team code" });
      }
      res.status(200).json({ message: "Valid team code", teamId: team.teamId });
    } catch (error) {
      console.error("Error validating team code:", error);
      res.status(500).json({ message: "Error validating team code", error: error.message });
    }
  });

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

export default router;