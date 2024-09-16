import { useEffect, useState } from 'react';
import { get, post } from '../../../utils/API';
import { toast, ToastContainer } from 'react-toastify'; // Import toast
import 'react-toastify/dist/ReactToastify.css'; // Import toast CSS

const EventsCard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registering, setRegistering] = useState(false);

  // Fetch events on component mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await get('/api/events');
        setEvents(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Error fetching events');
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Function to handle event registration
  const handleRegister = async (eventId) => {
    const uniqueID = localStorage.getItem('uniqueID'); // Retrieve uniqueID from local storage

    // If uniqueID is not found, show error toast
    if (!uniqueID) {
      toast.error('User ID not found. Please log in again.', {
        position: 'top-center',
      });
      return;
    }

    setRegistering(true); // Set registering state to true while request is in progress

    try {
      // Construct the endpoint using the eventId
      const endpoint = `/api/events/register/${eventId}`;

      // Send the registration request to the server
      const response = await post(endpoint, { uniqueID }); // Ensure correct data structure

      // Check if the registration was successful
      if (response.status === 200 && response.data.message) {
        if (response.data.message.includes('already registered')) {
          toast.warn('You are already registered for this event.', {
            position: 'top-center',
          });
        } else {
          toast.success('Registration successful!', {
            position: 'top-center',
          });
        }
      } else {
        toast.error('Unexpected response. Please check backend response structure.', {
          position: 'top-center',
        });
      }
    } catch (err) {
      console.error('Error registering for event:', err);
      toast.error('Failed to register for the event. Please try again.', {
        position: 'top-center',
      });
    } finally {
      setRegistering(false); // Reset registering state
    }
  };

  // Render loading state, error, or events
  if (loading) {
    return <p>Loading events...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4 overflow-auto">
      <ToastContainer /> {/* Toast container to display notifications */}
      {events.map((event) => (
        <div
          key={event.eventId} // Ensure eventId is used correctly
          className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px] relative inline-block transition-transform duration-300 ease-in-out hover:scale-105"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">{event.eventTitle}</h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {new Date(event.eventDate).toLocaleDateString()}
            </p>
          </div>
          <p className="mt-4 text-[#8D8A8A] text-sm lg:text-base montserrat font-medium">
            {event.eventDescription}
          </p>
          <p className="mt-2 text-sm text-[#29292B] font-bold">
            {event.eventId}
          </p>
          <div className="relative mt-6">
            <img
              src={event.eventCoverImage || '/default-image.png'}
              alt="Event"
<<<<<<< HEAD
              className="rounded-[20px] w-full h-[200px] object-cover" // Fixed height and maintain aspect ratio
=======
              className="rounded-[20px] w-full h-[200px] object-cover"
>>>>>>> 03cd9c2f13ca03bfe10d67246b8157fdaf1e4c15
            />
            {event.isRegisterButtonVisible && (
              <button
                onClick={() => handleRegister(event.eventId)} // Register using the correct eventId
                className={`absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base ${registering ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={registering}
              >
                {registering ? 'Registering...' : 'Register'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EventsCard;
