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


const participantSchema = new mongoose.Schema({
    uniqueID: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }, 
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon" },
});

const teamSchema = new mongoose.Schema({
  teamId: { type: String, required: true, unique: true },
  teamName: { type: String, required: true },
  hackathonId: { type: String, required: true }, // Reference to Hackathon
  teamLeaderId: { type: String, required: true }, // Reference to team leader
  teamSize: { type: Number, required: true, min: 1, max: 5 },
  category: { type: String, required: true }, 
  members: [{
    userId: { type: String, required: true }, // Reference to User
    role: { type: String, required: true }, // Role within the team (e.g., Developer, Designer)
  }],
  teamCode: { type: String, required: true },
});

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
const Participant = mongoose.model('Participant', participantSchema);
const Team = mongoose.model('Team', teamSchema);


export { Hackathon , Participant,Team};