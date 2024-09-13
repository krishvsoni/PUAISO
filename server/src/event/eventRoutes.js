import express from 'express';
import { Event } from './schema.js';
import { User } from '../server.js';
import { sendEventRegistrationEmail } from './mailer.js';

const router = express.Router();

const generateEventId = () => {
  const randomNumber = Math.floor(Math.random() * 1000000);
  return `PUAISO-${randomNumber}`;
};

router.get('/events', async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events', error });
  }
});

router.post('/events', async (req, res) => {
  const {
    eventTitle,
    eventDescription,
    eventDate,
    eventStatus,
    eventCoverImage,
    eventTime,
    isRegisterButtonVisible,
    eventType,
    eventVenue,
  } = req.body;

  try {
    const eventId = generateEventId();

    const newEvent = new Event({
      eventId,
      eventTitle,
      eventDescription,
      eventDate,
      eventStatus,
      eventCoverImage,
      eventTime,
      isRegisterButtonVisible,
      eventType,
      eventVenue,
    });

    await newEvent.save();
    res.status(201).json({ message: 'Event created successfully', event: newEvent });
  } catch (error) {
    res.status(400).json({ message: 'Error creating event', error });
  }
});

router.get('/events/:eventId', async (req, res) => {
  const { eventId } = req.params;

  try {
    const event = await Event.findOne({ eventId });
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching event details', error });
  }
});

router.post('/events/register/:eventIds', async (req, res) => {
  const { eventIds } = req.params;
  const { uniqueID } = req.body;

  try {
    const eventIdsArray = eventIds.split(',');

    const events = await Event.find({ eventId: { $in: eventIdsArray } });

    if (events.length === 0) {
      return res.status(404).json({ message: 'No events found' });
    }

    const user = await User.findOne({ uniqueID });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const newRegistrations = events.filter((event) => {
      if (!event._id) {
        return false;
      }

      return !user.registeredEvents.some((registeredEvent) => {
        if (!registeredEvent.eventId) {
          return false;
        }

        return registeredEvent.eventId.toString() === event._id.toString();
      });
    });

    if (newRegistrations.length === 0) {
      return res.status(400).json({ message: 'User already registered for all these events' });
    }

    newRegistrations.forEach((event) => {
      user.registeredEvents.push({
        eventId: event._id,
        eventTitle: event.eventTitle,
        eventDate: event.eventDate,
        eventTime: event.eventTime,
      });

      sendEventRegistrationEmail(user, event);

    });

    await user.save();

    res.status(200).json({
      message: `Successfully registered for ${newRegistrations.length} event(s).`,
      registeredEvents: user.registeredEvents,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error registering for the events', error: error.message || error });
  }
});

// reused event data here
router.get('/announcements', async (req, res) => {
  try {
    const announcements = await Event.find({}, 'eventTitle eventDescription eventDate');
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching announcements', error });
  }
});

// new annouce create add to event
router.post('/announcements', async (req, res) => {
  const { eventTitle, eventDescription, eventDate } = req.body;

  try {
    const eventId = generateEventId();

    const newAnnouncement = new Event({
      eventId,
      eventTitle,
      eventDescription,
      eventDate,
    });

    await newAnnouncement.save();
    res.status(201).json(newAnnouncement);
  } catch (error) {
    res.status(400).json({ message: 'Error creating announcement', error });
  }
});

router.get('/user/notifications/:uniqueID', async (req, res) => {
  const { uniqueID } = req.params;

  try {
    // Find the user by uniqueID, not by _id
    const user = await User.findOne({ uniqueID }).populate('registeredEvents.eventId');

    // If the user is not found
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if there are any registered events
    if (!user.registeredEvents || user.registeredEvents.length === 0) {
      return res.status(200).json({ message: 'No notifications yet', registeredEvents: [] });
    }

    // Return the user's registered events as notifications
    res.status(200).json(user.registeredEvents);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching registered events', error });
  }
});


export default router;
