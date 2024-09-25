import mongoose from "mongoose";

const hackathonSchema = new mongoose.Schema({
    teamName: { type: String, required: true },
    teamSize: { type: Number, required: true },
    teamCode: { type: String },
    leaderId: { type: String, required: true },
    problemStatement: { type: String, required: true },
    ppt: { type: String, required: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "Participant" }],
    // status: { type: String },

});

const participantSchema = new mongoose.Schema({
    // karte hai kuch iska bhi
    membershipId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: true }, 
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Hackathon" },

});

const Hackathon = mongoose.model('Hackathon', hackathonSchema);
const Participant = mongoose.model('Participant', participantSchema);

export { hackathonSchema , participantSchema};