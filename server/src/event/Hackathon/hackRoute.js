import express from 'express';
import bodyParser from 'body-parser';
import { Hackathon, Team } from './schema.js';
import { sendHackathonRegistrationEmail } from './mailer.js';
import mongoose from 'mongoose';
import { User } from '../../server.js';
const router = express.Router();
const { ObjectId } = mongoose.Types;

router.use(bodyParser.json());

const generateUniqueId = (title) => {
    const randomPart = Math.floor(Math.random() * 10000);
    return `${title.replace(/\s+/g, '-').toLowerCase()}-${randomPart}`;
};

function isValidObjectId(id) {
    return mongoose.Types.ObjectId.isValid(id);
}

const generateTeamCode = (teamName) => {
    const randomPart = Math.floor(Math.random() * 10000); 
    return `${teamName.replace(/\s+/g, '').toUpperCase()}-${randomPart}`;
};

const validateHackathon = (req, res) => {
    const { title, description, location, time, submissionDeadline } = req.body;
    if (!title || !description || !location || !time || !submissionDeadline) {
        return res.status(400).json({ message: 'Missing required fields' });
    }
};

router.post('/create-hackathon', async (req, res) => {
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
        res.status(201).json({ message: 'Hackathon created successfully', hackathonId });
    } catch (error) {
        console.error('Error creating hackathon:', error);
        res.status(500).json({ message: 'Error creating hackathon', error: error.message });
    }
});

router.get('/teams/:hackathonId', async (req, res) => {
    const { hackathonId } = req.params;

    // No need to check if hackathonId is a valid ObjectId since you're using a string-based ID
    try {
        const teams = await Team.find({ hackathonId });
        res.status(200).json(teams);
    } catch (error) {
        console.error('Error getting teams:', error);
        res.status(500).json({ message: 'Error getting teams', error: error.message });
    }
});


router.post('/create-team', async (req, res) => {
    const { teamName, hackathonId, teamLeaderId } = req.body;

    if (!isValidObjectId(hackathonId) || !isValidObjectId(teamLeaderId)) {
        return res.status(400).json({ message: 'Invalid hackathonId or teamLeaderId' });
    }

    try {
        const user = await User.findById(teamLeaderId);
        if (!user) {
            return res.status(404).json({ message: 'Team leader not found' });
        }

        // Generate the teamCode dynamically
        const teamCode = generateTeamCode(teamName);

        const newTeam = new Team({
            teamName,
            hackathonId: new mongoose.Types.ObjectId(hackathonId),
            teamLeaderId: new mongoose.Types.ObjectId(teamLeaderId),
            teamCode, // use the generated teamCode here
            members: [{ userId: new mongoose.Types.ObjectId(teamLeaderId), role: 'Captain' }],
        });

        await newTeam.save();
        res.status(201).json({ message: 'Team created successfully', teamCode });
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ message: 'Error creating team', error: error.message });
    }
});


router.post('/join-team', async (req, res) => {
    const { teamCode, userId } = req.body;

    if (!isValidObjectId(userId)) {
        return res.status(400).json({ message: 'Invalid userId' });
    }

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const team = await Team.findOne({ teamCode });
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const existingMember = team.members.find(member => member.userId.toString() === userId);
        if (existingMember) {
            return res.status(400).json({ message: 'User is already part of the team' });
        }

        team.members.push({ userId: new mongoose.Types.ObjectId(userId), role: 'Member' });
        await team.save();

        res.status(200).json({ message: 'Joined team successfully' });
    } catch (error) {
        console.error('Error joining team:', error);
        res.status(500).json({ message: 'Error joining team', error: error.message });
    }
});

router.post('/register-team', async (req, res) => {
    const { teamId } = req.body;

    if (!teamId) {
        return res.status(400).json({ message: 'Missing teamId' });
    }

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
    }
});

export default router;
