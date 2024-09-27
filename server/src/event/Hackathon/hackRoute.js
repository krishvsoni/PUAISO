import express from 'express';
import bodyParser from 'body-parser';
import { Hackathon, Team } from './schema.js';
import { sendHackathonRegistrationEmail } from './mailer.js';

const router = express.Router();

router.use(bodyParser.json());

const generateUniqueId = (title) => {
    const randomPart = Math.floor(Math.random() * 10000); 
    return `${title.replace(/\s+/g, '-').toLowerCase()}-${randomPart}`; 
};

router.post('/create-hackathon', async (req, res) => {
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
            instructions
        });

        await newHackathon.save();
        res.status(201).json({ message: 'Hackathon created successfully', hackathonId });
    } catch (error) {
        console.error('Error creating hackathon:', error);
        res.status(500).json({ message: 'Error creating hackathon', error: error.message });
    }
});

router.get('/get-teams/:hackathonId', async (req, res) => {
    const { hackathonId } = req.params;

    try {
        const teams = await Team.find({ hackathonId }).populate('members.userId');
        res.status(200).json(teams);
    } catch (error) {
        console.error('Error getting teams:', error);
        res.status(500).json({ message: 'Error getting teams', error: error.message });
    }
});

router.post('/create-team', async (req, res) => {
    const { teamName, teamLeaderId, hackathonId } = req.body;
    const teamId = generateUniqueId(teamName);

    try {
        const newTeam = new Team({
            teamId,
            teamName,
            teamLeaderId,
            hackathonId,
            members: [] 
        });

        await newTeam.save();
        res.status(201).json({ message: 'Team created successfully', teamId });
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ message: 'Error creating team', error: error.message });
    }
});

router.post('/join-team', async (req, res) => {
    const { teamId, userId, role } = req.body;

    try {
        const team = await Team.findOne({ teamId });
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const existingMember = team.members.find(member => member.userId.toString() === userId);
        if (existingMember) {
            return res.status(400).json({ message: 'User is already part of the team' });
        }

        team.members.push({ userId, role });
        await team.save();

        res.status(200).json({ message: 'Joined team successfully' });
    } catch (error) {
        console.error('Error joining team:', error);
        res.status(500).json({ message: 'Error joining team', error: error.message });
    }
});

router.post('/register-team', async (req, res) => {
    const { teamId } = req.body;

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


