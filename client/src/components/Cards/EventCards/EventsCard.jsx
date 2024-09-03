/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react';
import { get, post } from '../../../utils/API';

const EventsCard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registrationMessage, setRegistrationMessage] = useState('');
  const [registering, setRegistering] = useState(false); // New state to track registration process

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await get('/api/events');
        setEvents(response.data);
        setLoading(false);
      } catch (_) {
        setError('Error fetching events');
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleRegister = async (eventId) => {
    const uniqueID = localStorage.getItem('uniqueID');

    if (!uniqueID) {
      setRegistrationMessage('User ID not found. Please log in again.');
      return;
    }

    setRegistering(true); // Set registering state to true
    try {
      await post(`/api/events/register/${eventId}`, { userID: uniqueID });
      setRegistrationMessage('Successfully registered for the event!');
    } catch (_) {
      setRegistrationMessage('Failed to register for the event. Please try again.');
    } finally {
      setRegistering(false); // Reset registering state
    }
  };

  if (loading) {
    return <p>Loading events...</p>; // Consider adding a spinner or skeleton loader here
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4">
      {events.map((event, index) => (
        <div
          key={index}
          className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px]"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">{event.eventTitle}</h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {new Date(event.eventDate).toLocaleDateString()}
              <br />
              {event.eventTime}
            </p>
          </div>
          <p className="mt-4 text-[#8D8A8A] text-sm lg:text-base montserrat font-medium">
            {event.eventDescription}
          </p>
          <div className="relative mt-6">
            <img
              src={event.eventCoverImage || '/default-image.png'}
              alt="Event"
              className="rounded-[20px] w-full h-auto object-cover"
            />
            {event.isRegisterButtonVisible && (
              <button
                onClick={() => handleRegister(event.id)}
                className={`absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base ${registering ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={registering} // Disable button during registration
              >
                {registering ? 'Registering...' : 'Register'}
              </button>
            )}
          </div>
        </div>
      ))}
      {registrationMessage && <p className="text-center mt-4">{registrationMessage}</p>}
    </div>
  );
};

export default EventsCard;
