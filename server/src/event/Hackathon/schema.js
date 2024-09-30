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
<<<<<<< HEAD
  teamId: { type: String, unique: true, required: true },
  teamName: { type: String, required: true },
  hackathonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hackathon', required: true },
  teamLeaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, required: true },
=======
  teamId: { type: String, required: true, unique: true },
  teamName: { type: String, required: true },
  hackathonId: { type: String, required: true }, // Reference to Hackathon
  teamLeaderId: { type: String, required: true }, // Reference to team leader
  teamSize: { type: Number, required: true, min: 1, max: 5 },
  category: { type: String, required: true }, 
  members: [{
    userId: { type: String, required: true }, // Reference to User
    role: { type: String, required: true }, // Role within the team (e.g., Developer, Designer)
>>>>>>> 0a6b22c200007d3cc5dfdf3e50d44c980bdd2147
  }],
  teamCode: { type: String, required: true, unique: true },
});

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
const Team = mongoose.model('Team', teamSchema);

export { Hackathon, Team };