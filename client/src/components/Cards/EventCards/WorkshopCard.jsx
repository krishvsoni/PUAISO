import { useEffect, useState } from 'react';
import { get, post } from '../../../utils/API'; // Ensure post is correctly imported
import { toast, ToastContainer } from 'react-toastify'; // Import toast
import 'react-toastify/dist/ReactToastify.css'; // Import toast CSS

const WorkshopCard = () => {
  const [workshops, setWorkshops] = useState([]);
  const [registering, setRegistering] = useState(false);

  // Fetch workshops on component mount
  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        // Fetch events from the backend using the get function
        const response = await get('/api/events');
        const events = response.data;

        // Filter workshops from the events
        const filteredWorkshops = events.filter((event) => event.eventType === 'Workshop');
        setWorkshops(filteredWorkshops);
      } catch (error) {
        console.error('Error fetching workshops:', error);
      }
    };

    fetchWorkshops();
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
      const response = await post(endpoint, { uniqueID });

      // Check if the registration was successful
      if (response.status === 200 && response.data.message) {
        if (response.data.message.includes('already registered')) {
          toast.warn('You are already registered for this workshop.', {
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
      console.error('Error registering for workshop:', err);
      toast.error('Failed to register for the workshop. Please try again.', {
        position: 'top-center',
      });
    } finally {
      setRegistering(false); // Reset registering state
    }
  };

  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4 overflow-auto">
      <ToastContainer /> {/* Toast container to display notifications */}
      {workshops.map((workshop, index) => (
        <div key={index} className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px]">
          {/* Event Title and Date */}
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">{workshop.eventTitle}</h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {new Date(workshop.eventDate).toLocaleDateString()}
              <br />
              {workshop.eventTime}
            </p>
          </div>

          {/* Event Description */}
          <p className="mt-4 text-[#8D8A8A] montserrat font-medium text-sm lg:text-base">
            {workshop.eventDescription}
          </p>

          {/* Event Image and Register Button */}
          <div className="relative mt-6">
            <img
              src={workshop.eventCoverImage || '/default-image.png'}
              alt="Workshop"
              className="rounded-[20px] w-full h-auto object-cover" // Maintain aspect ratio
            />
            {workshop.isRegisterButtonVisible && (
              <button
                onClick={() => handleRegister(workshop.eventId)} // Register using the correct eventId
                className={`absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[30px] text-sm lg:text-base ${
                  registering ? 'opacity-50 cursor-not-allowed' : ''
                }`}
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

export default WorkshopCard;
