import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';
import { Hackathon, Participant } from './schema.js';

const app = express();

app.use(bodyParser.json());

// Create Team
app.post('/create-team', async (req, res) => {
    const { teamName, teamSize, leaderId, problemStatement } = req.body;
    const teamCode = uuidv4();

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
    res.json({ teamCode });
});

// Join Team
app.post('/join-team', async (req, res) => {
    const { teamCode, membershipId, name, email, phone } = req.body;

    const team = await Hackathon.findOne({ teamCode });
    if (!team) {
        return res.status(404).json({ message: 'Team not found' });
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

    res.json({ message: 'Joined team successfully' });
});

// Register Team
app.post('/register-team', async (req, res) => {
    const { teamCode } = req.body;

    const team = await Hackathon.findOne({ teamCode }).populate('members');
    if (!team) {
        return res.status(404).json({ message: 'Team not found' });
    }

    // team.status = 'under review';
    await team.save();

    res.json({ message: 'Team registered successfully' });
});
