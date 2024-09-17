import { useEffect, useState } from 'react';
import { get, post } from '../../../utils/API';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const WorkshopCard = () => {
  const [workshops, setWorkshops] = useState([]);
  const [filteredWorkshops, setFilteredWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [filter, setFilter] = useState('ongoing'); // Default filter is 'ongoing'

  // Get current IST time
  const getCurrentTimeIST = () => {
    const now = new Date();
    const istOffset = 330; // IST is UTC + 5:30
    return new Date(now.getTime() + istOffset * 60000);
  };

  const currentISTTime = getCurrentTimeIST();

  // Filter workshops based on selected filter
  const filterWorkshops = (workshops, filter) => {
    return workshops.filter((workshop) => {
      const workshopDate = new Date(workshop.eventDate);
      if (filter === 'past') {
        return workshopDate < currentISTTime;
      } else if (filter === 'ongoing') {
        return workshopDate.toDateString() === currentISTTime.toDateString();
      } else if (filter === 'upcoming') {
        return workshopDate > currentISTTime;
      }
      return true;
    });
  };

  // Fetch workshops on component mount
  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        const response = await get('/api/events');
        const events = response.data;

        // Filter workshops from the events
        const filteredWorkshops = events.filter((event) => event.eventType === 'Workshop');
        setWorkshops(filteredWorkshops);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching workshops:', error);
        toast.error('Error fetching workshops.', { position: 'top-center' });
        setLoading(false);
        setError('Error fetching workshops');
      }
    };

    fetchWorkshops();
  }, []);

  useEffect(() => {
    setFilteredWorkshops(filterWorkshops(workshops, filter));
  }, [workshops, filter, currentISTTime]);

  // Function to handle event registration
  const handleRegister = async (eventId) => {
    const uniqueID = localStorage.getItem('uniqueID');

    if (!uniqueID) {
      toast.error('User ID not found. Please log in again.', { position: 'top-center' });
      return;
    }

    setRegistering(true);

    try {
      const endpoint = `/api/events/register/${eventId}`;
      const response = await post(endpoint, { uniqueID });

      if (response.status === 200 && response.data.message) {
        if (response.data.message.includes('already registered')) {
          toast.warn('You are already registered for this workshop.', { position: 'top-center' });
        } else {
          toast.success('Registration successful!', { position: 'top-center' });
        }
      } else {
        toast.error('Unexpected response. Please check backend response structure.', {
          position: 'top-center',
        });
      }
    } catch (err) {
      console.error('Error registering for workshop:', err);
      toast.error('Already registered for the workshop.', { position: 'top-center' });
    } finally {
      setRegistering(false);
    }
  };

  // Render loading state, error, or workshops
  if (loading) {
    return <p>Loading workshops...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="flex lg:flex-nowrap space-x-6 mt-5 lg:px-0 px-4">
      {/* Filter buttons */}
      <div className="w-[200px]">
        <div className="space-y-2">
          <button
            className={`w-full py-2 px-4 rounded-md border-4 ${filter === 'ongoing' ? 'bg-pink text-black' : 'bg-white'}`}
            onClick={() => setFilter('ongoing')}
          >
            Ongoing Workshops
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md border-4 ${filter === 'upcoming' ? 'bg-pink text-black' : 'bg-white'}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming Workshops
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md border-4 ${filter === 'past' ? 'bg-pink text-black' : 'bg-white'}`}
            onClick={() => setFilter('past')}
          >
            Past Workshops
          </button>
        </div>
      </div>

      {/* Workshop Cards */}
      <div className="flex space-x-6 lg:px-0 px-4 overflow-auto">
        <ToastContainer />
        {filteredWorkshops.length === 0 ? (
          <p>No workshops available right now</p>
        ) : (
          filteredWorkshops.map((workshop) => {
            const workshopDate = new Date(workshop.eventDate);
            const isPast = workshopDate < currentISTTime;

            return (
              <div
                key={workshop.eventId}
                className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px] relative inline-block transition-transform duration-300 ease-in-out hover:scale-105"
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-[24px] lg:text-[28px] outfit">{workshop.eventTitle}</h3>
                  <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
                    {new Date(workshop.eventDate).toLocaleDateString()}
                  </p>
                </div>
                <p className="mt-4 text-[#8D8A8A] text-sm lg:text-base montserrat font-medium">
                  {workshop.eventDescription}
                </p>

                <div className="relative mt-6">
                  <img
                    src={workshop.eventCoverImage || '/default-image.png'}
                    alt="Workshop"
                    className="rounded-[20px] w-full h-[300px] object-cover"
                  />
                  {workshop.isRegisterButtonVisible && (
                    <button
                      onClick={() => handleRegister(workshop.eventId)}
                      className={`absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base ${
                        registering || isPast ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      disabled={registering || isPast}
                    >
                      {registering ? 'Registering...' : 'Register'}
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default WorkshopCard;
