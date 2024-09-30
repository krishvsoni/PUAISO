import mongoose from "mongoose";

const hackathonSchema = new mongoose.Schema({
  hackathonId: { type: String, unique: true, required: true },  
  title: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  time: { type: Date },
  details: { type: String },
  submissionDeadline: { type: Date },
  instructions: { type: String }
});

const teamSchema = new mongoose.Schema({
  teamId: { type: String, required: true, unique: true },
  teamName: { type: String, required: true },
  hackathonId: { type: String, required: true }, // Reference to Hackathon
  teamLeaderId: { type: String, required: true }, // Reference to team leader
  teamSize: { type: Number, required: true, min: 1, max: 5 },
  category: { type: String, required: true }, 
  members: [{
    name: { type: String, required: true }, 
    email: { type: String, required: false }, 
    phone: { type: String, required: false }, 
    //userId: { type: String, required: true }, 
    role: { type: String, required: true }, // Role within the team (captain, meber etc)
  }],
  teamCode: { type: String, required: true, unique: true },
  pptLink: { type: String, required: false },
});

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
const Team = mongoose.model('Team', teamSchema);

export { Hackathon, Team };