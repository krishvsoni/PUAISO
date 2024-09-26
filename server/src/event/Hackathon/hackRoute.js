import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';
import { Hackathon, Participant } from './schema.js';
import { sendHackathonRegistrationEmail } from './mailer.js';

const router = express.Router();

router.use(bodyParser.json());

// Create Team
router.post('/create-team', async (req, res) => {
    const { teamName, teamSize, leaderId, problemStatement, ppt } = req.body;
    const teamCode = uuidv4();

    try {
        const newTeam = new Hackathon({
            teamName,
            teamSize,
            teamCode,
            leaderId,
            problemStatement,
            ppt,
            members: []
        });

        await newTeam.save();
        res.status(201).json({ message: 'Team created successfully', teamCode });
    } catch (error) {
        console.error('Error creating team:', error);
        res.status(500).json({ message: 'Error creating team', error: error.message });
    }
});

// Join Team
router.post('/join-team', async (req, res) => {
    const { teamCode, membershipId, name, email, phone } = req.body;

    try {
        const team = await Hackathon.findOne({ teamCode });
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const existingMember = await Participant.findOne({ membershipId, team: team._id });
        if (existingMember) {
            return res.status(400).json({ message: 'Participant is already part of the team' });
        }

        const newParticipant = new Participant({
            membershipId,
            name,
            email,
            phone,
            team: team._id
        });

        await newParticipant.save();
        team.members.push(newParticipant._id);
        await team.save();



        res.status(200).json({ message: 'Joined team successfully' });
    } catch (error) {
        console.error('Error joining team:', error);
        res.status(500).json({ message: 'Error joining team', error: error.message });
    }
});

// Register Team
router.post('/register-team', async (req, res) => {
    const { teamCode } = req.body;

    try {
        const team = await Hackathon.findOne({ teamCode }).populate('members');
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
