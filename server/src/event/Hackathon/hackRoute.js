import express from "express";
import bodyParser from "body-parser";
import { config as configDotenv } from "dotenv";
import { Team, Hackathon, Participant } from "./schema.js";
import {
  sendHackathonRegistrationEmail,
  sendTeamJoinNotificationEmail,
} from "./mailer.js";
import { User } from "../../server.js";


configDotenv();

const router = express.Router();
router.use(bodyParser.json());

const hackathonDetails = {
  hackathonId: "AIHACKS2024",
  title: "AI Hacks 2024",
  description: "The PU AI Society Annual College Hackathon.",
  location: "Round 1: Online, Round 2: Onsite",
  time: "2024-12-02",
  details: "Hackathon focused on AI technologies.",
  submissionDeadline: "2024-11-20",
  instructions: "Submit a PPT and code repository link.",
};

export { hackathonDetails };



const authenticate = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
configDotenv();
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.uniqueID;
    req.user = await User.findById(decoded.userId)
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
}
};




// Create an API endpoint to serve hackathon details
router.get("/hackathon", (req, res) => {
  res.status(200).json(hackathonDetails);
});

// Save hackathon details to the database
const saveHackathonDetails = async () => {
  try {
    let hackathon = await Hackathon.findOne({
      hackathonId: hackathonDetails.hackathonId,
    });
    if (hackathon) {
      hackathon = Object.assign(hackathon, hackathonDetails);
    } else {
      hackathon = new Hackathon(hackathonDetails);
    }
    await hackathon.save();
    console.log("Hackathon details saved successfully");
  } catch (error) {
    console.error("Error saving hackathon details:", error);
  }
};

saveHackathonDetails();

const generateUniqueId = (title) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${title.replace(/\s+/g, "-").toLowerCase()}-${randomPart}`;
};

const generateTeamCode = (teamName) => {
  const randomPart = Math.floor(Math.random() * 10000);
  return `${teamName.replace(/\s+/g, "").toUpperCase()}-${randomPart}`;
};

router.post("/create-team", authenticate,async (req, res) => {
  const {
    teamName,
    teamLeaderId,
    teamLeaderName,
    teamSize,
    category,
    email,
    phone,
  } = req.body;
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

    // Create the new team
    const newTeam = new Team({
      teamId,
      teamName,
      hackathonId,
      teamLeaderId,
      teamSize,
      category,
      members: [
        {
          uniqueID: teamLeaderId,
          name: teamLeaderName,
          email,
          phone,
          role: "Captain",
        },
      ],
      teamCode,
    });

    // Save the team
    await newTeam.save();

    // Save the team leader as a participant with the team's teamId and teamName
    const participant = new Participant({
      uniqueID: teamLeaderId,
      name: teamLeaderName,
      email,
      phone,
      team: { teamName: newTeam.teamName, teamId: newTeam.teamId }, // Store teamName and teamId
    });
    await participant.save();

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

router.post("/register-team", async (req, res) => {
  const { teamId, uniqueID, pptLink } = req.body;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamLeaderId !== uniqueID) {
      return res.status(403).json({
        message: "Only the team leader can register the team for the hackathon",
      });
    }

    if (team.registered) {
      return res
        .status(400)
        .json({ message: "Team is already registered for the hackathon" });
    }

    const { hackathonId } = hackathonDetails;
    if (!hackathonId) {
      return res.status(400).json({ message: "Hackathon details not found" });
    }

    await sendHackathonRegistrationEmail(team);

    team.pptLink = pptLink;
    team.registered = true;
    await team.save();

    // Update user's hackathons array for team members
    for (const member of team.members) {
      await User.updateOne(
        { uniqueID: member.uniqueID },
        { $push: { hackathons: { hackathonId, teamId, role: member.role } } }
      );
    }

    res.status(200).json({
      message: "Team successfully registered for the hackathon",
      teamId,
      hackathonId,
    });
  } catch (error) {
    console.error("Error registering team:", error);
    res.status(500).json({
      message: "Error registering team",
      error: error.message,
    });
  }
});

router.get("/registered-teams", async (req, res) => {
  try {
    const registeredTeams = await Team.find({ registered: true });
    if (registeredTeams.length === 0) {
      return res.status(404).json({ message: "No registered teams found" });
    }
    res.status(200).json({
      message: "Registered teams fetched successfully",
      teams: registeredTeams,
    });
  } catch (error) {
    console.error("Error fetching registered teams:", error);
    res.status(500).json({
      message: "Error fetching registered teams",
      error: error.message,
    });
  }
});

// validate team code on join team page
router.post("/validate-team-code", authenticate, async (req, res) => {
  const { teamCode } = req.body;

  try {
    const team = await Team.findOne({ teamCode });
    // console.log(team);
    // console.log("teamsize" + team.teamSize);
    // console.log("teamsize type" + typeof team.teamSize);
    // console.log("team members length" + team.members.length);
    // console.log("team members length type" + typeof team.members.length);

    if (team) {
      return res
        .status(200)
        .json({ valid: true, message: "Team code is valid", teamLeaderId: team.teamLeaderId });
    }
    // else if (team.teamSize === team.members.length) {
    //   return res.status(404).json({ valid: false, message: "Team is full" });
    // }
    else {
      return res
        .status(404)
        .json({ valid: false, message: "Team code is invalid" });
    }
  } catch (error) {
    console.error("Error validating team code:", error);
    res
      .status(500)
      .json({ message: "Error validating team code", error: error.message });
  }
});


router.get("/team-details/:uniqueID", async (req, res) => {
  // const { uniqueID } = localStorage.getItem("uniqueID");
  const { uniqueID } = req.params;

  try {
    const participant = await Participant.findOne({ uniqueID });
    if (!participant || !participant.team) {
      return res.status(404).json({ message: "User is not part of any team" });
    }

    const team = await Team.findOne({ teamId: participant.team.teamId });
    if (!team) {
      return res.status(404).json({ message: "Team details not found" });
    }

    res.status(200).json({
      teamName: team.teamName,
      teamId: team.teamId,
      members: team.members.map(({ name, email, role, uniqueID }) => ({
        name,
        email,
        role,
        uniqueID,
      })),
      teamLeaderId: team.teamLeaderId,
      teamCode: team.teamCode,
      category: team.category,
      teamSize: team.teamSize,
    });
  } catch (error) {
    console.error("Error fetching team details:", error);
    res.status(500).json({
      message: "Error fetching team details",
      error: error.message,
    });
  }
});

// this route is for fetching team details by team code testing purpose only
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
    res
      .status(500)
      .json({ message: "Error fetching team details", error: error.message });
  }
});

// Join a team
router.post("/join-team", async (req, res) => {
  const { teamCode, uniqueID, name, email, phone } = req.body;

  try {
    // Find the team by the provided team code
    const team = await Team.findOne({ teamCode });
    // if (!team) {
    //   return res.status(404).json({ message: "Team not found" });
    // }

    // Check if the user is already a member of the team
    const isMemberExists = team.members.some(
      (member) => member.uniqueID === uniqueID || member.email === email
    );
    console.log("isMemberExists" + isMemberExists);

    if (isMemberExists) {
      return res
        .status(400)
        .json({ message: "User is already a member of the team" });
    }

    // Add the new member to the team
    const newMember = { uniqueID, name, email, phone, role: "Hacker" };
    team.members.push(newMember);
    await team.save();

    // Save the new member's details in the Participant collection with teamName and teamId
    const participant = new Participant({
      uniqueID,
      name,
      email,
      phone,
      team: { teamName: team.teamName, teamId: team.teamId }, // Store teamName and teamId
    });
    await participant.save();

    // Send a notification email (optional, if the function exists)
    await sendTeamJoinNotificationEmail(newMember, team);

    res.status(200).json(newMember);
  } catch (error) {
    console.error("Error joining team:", error);
    res
      .status(500)
      .json({ message: "Error joining team", error: error.message });
  }
});

// Delete a team
router.delete("/delete-team",authenticate, async (req, res) => {
  const { teamId, uniqueID } = req.body;
  const { hackathonId } = hackathonDetails;

  try {
    const team = await Team.findOne({ teamId, hackathonId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (team.teamLeaderId !== uniqueID) {
      return res
        .status(403)
        .json({ message: "Only the team leader can delete the team" });
    }

    await Participant.deleteMany({ "team.teamId": teamId });

    await Team.deleteOne({ teamId, hackathonId });
    res.status(200).json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("Error deleting team:", error);
    res
      .status(500)
      .json({ message: "Error deleting team", error: error.message });
  }
});

// Leave a team
router.post("/leave-team", authenticate, async (req, res) => {
  const { teamId, email, uniqueID } = req.body;
  // const uniqueID = req.uniqueID;

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    const memberIndex = team.members.findIndex(
      (member) => member.uniqueID === uniqueID && member.email === email
    );
    // console.log("saadi " + uniqueID);
    // console.log("memebr " + team.members.uniqueID);

    if (memberIndex === -1) {
      return res.status(404).json({ message: "User is not part of the team" });
    }

    if (team.teamLeaderId === uniqueID) {
      return res.status(403).json({
        message:
          "Team leader cannot leave the team. You must delete the team instead.",
      });
    }

    team.members.splice(memberIndex, 1);
    await team.save();

    const participantRemoval = await Participant.findOneAndDelete({ uniqueID });
    if (!participantRemoval) {
      console.log(
        `Participant with uniqueID ${uniqueID} not found in Participants collection`
      );
    } else {
      console.log(
        `Participant ${participantRemoval.name} removed from Participants collection`
      );
    }

    console.log(res + "res");

    res.status(200).json({ message: "You have successfully left the team" });
  } catch (error) {
    console.error("Error leaving team:", error);
    res
      .status(500)
      .json({ message: "Error leaving team", error: error.message });
  }
});

router.post("/remove-member",authenticate, async (req, res) => {
  const { teamId, email, uniqueID } = req.body; // Get uniqueID from request body

  try {
    const team = await Team.findOne({ teamId });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if the provided uniqueID is the team leader's ID
    if (team.teamLeaderId !== uniqueID) {
      return res
        .status(403)
        .json({ message: "Only the team leader can remove members" });
    }

    // Find the member to be removed
    const memberIndex = team.members.findIndex(
      (member) => member.email === email
    );
    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found in the team" });
    }

    // Remove the member from the team
    team.members.splice(memberIndex, 1);
    await team.save();

    const participantRemoval = await Participant.findOneAndDelete({ email });
    if (!participantRemoval) {
      console.log(
        `Participant with uniqueID ${uniqueID} not found in Participants collection`
      );
    } else {
      console.log(
        `Participant ${participantRemoval.name} removed from Participants collection`
      );
    }

    console.log(res + "res");

    res.status(200).json({ message: "Member removed from team" });
  } catch (error) {
    console.error("Error removing member:", error);
    res
      .status(500)
      .json({ message: "Error removing member", error: error.message });
  }
});

router.get("/teams", async (req, res) => {
  try {
    const teams = await Team.find({
      hackathonId: hackathonDetails.hackathonId,
    });
    res.status(200).json(teams);
  } catch (error) {
    console.error("Error fetching teams:", error);
    res
      .status(500)
      .json({ message: "Error fetching teams", error: error.message });
  }
});

router.get("/teams/:teamId", async (req, res) => {
  const { teamId } = req.params;

  try {
    const team = await Team.findOne({
      teamId,
      hackathonId: hackathonDetails.hackathonId,
    });
    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }
    res.status(200).json(team);
  } catch (error) {
    console.error("Error fetching team:", error);
    res
      .status(500)
      .json({ message: "Error fetching team", error: error.message });
  }
});


router.get("/team-details-by-leader/:teamLeaderId", async (req, res) => {
  const { teamLeaderId } = req.params;

  try {
    const team = await Team.findOne({ teamLeaderId });
    if(!team) {
      return res.status(404).json({ message: "Team not found" });
    }
    res.status(200).json(team);
  } catch (error) {
    console.error("Error fetching team details:", error);
    res.status(500).json({ message: "Error fetching team details", error: error.message });
  }
});


// New route to fetch team details by participant's unique ID
router.get("/team-details-by-participant/:uniqueID", async (req, res) => {
  const { uniqueID } = req.params;
try {
  // Find the participant by uniqueID
  const participant = await Participant.findOne({ uniqueID });
  if (!participant) {
    return res.status(404).json({ message: "Participant not found" });
  }

  // Find the team by teamId from the participant's data
  const team = await Team.findOne({ teamId: participant.team.teamId });
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }

  res.status(200).json(team);
} catch (error) {
  console.error("Error fetching team details:", error);
  res.status(500).json({ message: "Error fetching team details", error: error.message });
}
});

export default router;

