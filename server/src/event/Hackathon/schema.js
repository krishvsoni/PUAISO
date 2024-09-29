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
  teamId: { type: String, unique: true, required: true },
  teamName: { type: String, required: true },
  hackathonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hackathon', required: true },
  teamLeaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true },
  }],
  teamCode: { type: String, required: true, unique: true },
});

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
const Team = mongoose.model('Team', teamSchema);

export { Hackathon, Team };