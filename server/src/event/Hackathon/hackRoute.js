import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';
import { Hackathon, Participant } from './schema.js';
import { sendHackathonRegistrationEmail, sendTeamJoinNotificationEmail } from './mailer.js';
import { User } from '../../server.js'; 

const router = express.Router();
router.use(bodyParser.json());

// Create Team
router.post('/create-team', async (req, res) => {
    const { teamName, teamSize, problemStatement, ppt, uniqueID } = req.body;
    const teamCode = uuidv4();

    try {
        
        const user = await User.findOne({ uniqueID });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const newTeam = new Hackathon({
            teamName,
            teamSize,
            teamCode,
            leaderId: user.uniqueID, 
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
    const { teamCode, name, email, phone, uniqueID } = req.body;

    try {
        // Fetch the user by uniqueID
        const user = await User.findOne({ uniqueID });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const team = await Hackathon.findOne({ teamCode });
        if (!team) {
            return res.status(404).json({ message: 'Team not found' });
        }

        const existingMember = await Participant.findOne({ uniqueID: user.uniqueID, team: team._id });
        if (existingMember) {
            return res.status(400).json({ message: 'Participant is already part of the team' });
        }

        const newParticipant = new Participant({
            uniqueID: user.uniqueID,
            name,
            email,
            phone,
            team: team._id
        });

        await newParticipant.save();
        team.members.push(newParticipant._id);
        await team.save();

        await sendTeamJoinNotificationEmail(newParticipant, team);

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

       
        if (team.members.length !== team.teamSize) {
            return res.status(400).json({ message: `Team size should be ${team.teamSize}` });
        }

     
        await sendHackathonRegistrationEmail(team);

        res.status(200).json({ message: 'Team registered successfully' });
    } catch (error) {
        console.error('Error registering team:', error);
        res.status(500).json({ message: 'Error registering team', error: error.message });
    }
});

export default router;
