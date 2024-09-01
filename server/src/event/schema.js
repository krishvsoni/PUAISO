import e from "express";
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    eventId: { type: String, required: true, unique: true },
    eventTitle: { type: String, required: true },
    eventDescription: { type: String, required: true },
    eventDate: { type: Date, required: true },
    eventStatus: { type: String, required: true }, // e.g., "Upcoming", "Ongoing", "Completed"
    eventCoverImage: { type: String, required: true }, // URL to the cover image
    eventTime: { type: String, required: true }, // e.g., "10:00 AM - 2:00 PM"
    isRegisterButtonVisible: { type: Boolean, required: true }, // Indicates if the register button is shown
    eventType: { type: String }, // Optional, e.g., "Workshop", "Seminar"
    eventVenue: { type: String, required: true },
  });
  
  const Event = mongoose.model('Event', eventSchema);


  export { Event };

  