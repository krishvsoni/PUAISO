import { useEffect, useState } from 'react';
import { get, post } from '../../../utils/API';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SeminarCard = () => {
  const [seminars, setSeminars] = useState([]);
  const [filteredSeminars, setFilteredSeminars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [registering, setRegistering] = useState(false);
  const [filter, setFilter] = useState('ongoing'); // Default filter is 'ongoing'

  // Function to get current time in IST
  const getCurrentTimeIST = () => {
    const now = new Date();
    const istOffset = 330; // IST is UTC + 5:30
    const istTime = new Date(now.getTime() + istOffset * 60000);
    return istTime;
  };

  const currentISTTime = getCurrentTimeIST();

  // Filter seminars based on selected filter
  const filterSeminars = (seminars, filter) => {
    return seminars.filter((seminar) => {
      const seminarDate = new Date(seminar.eventDate);
      if (filter === 'past') {
        return seminarDate < currentISTTime;
      } else if (filter === 'ongoing') {
        return seminarDate.toDateString() === currentISTTime.toDateString();
      } else if (filter === 'upcoming') {
        return seminarDate > currentISTTime;
      }
      return true;
    });
  };

  // Fetch seminars on component mount
  useEffect(() => {
    const fetchSeminars = async () => {
      try {
        const response = await get('/api/events');
        const events = response.data;

        // Filter seminars from the events
        const filteredSeminars = events.filter((event) => event.eventType === 'Seminar');
        setSeminars(filteredSeminars);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching seminars:', error);
        toast.error('Error fetching seminars.', { position: 'top-center' });
        setLoading(false);
        setError('Error fetching seminars');
      }
    };

    fetchSeminars();
  }, []);

  useEffect(() => {
    setFilteredSeminars(filterSeminars(seminars, filter));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seminars, filter, currentISTTime]);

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
          toast.warn('You are already registered for this seminar.', { position: 'top-center' });
        } else {
          toast.success('Registration successful!', { position: 'top-center' });
        }
      } else {
        toast.error('Unexpected response. Please check backend response structure.', {
          position: 'top-center',
        });
      }
    } catch (err) {
      console.error('Error registering for seminar:', err);
      toast.error('Error registering for the seminar.', { position: 'top-center' });
    } finally {
      setRegistering(false);
    }
  };

  // Render loading state, error, or seminars
  if (loading) {
    return <p>Loading seminars...</p>;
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
            Ongoing Seminars
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md border-4 ${filter === 'upcoming' ? 'bg-pink text-black' : 'bg-white'}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming Seminars
          </button>
          <button
            className={`w-full py-2 px-4 rounded-md border-4 ${filter === 'past' ? 'bg-pink text-black' : 'bg-white'}`}
            onClick={() => setFilter('past')}
          >
            Past Seminars
          </button>
        </div>
      </div>

      {/* Seminar Cards */}
      <div className="flex space-x-6 lg:px-0 px-4 overflow-auto">
        <ToastContainer />
        {filteredSeminars.length === 0 ? (
          <p>No seminars available right now</p>
        ) : (
          filteredSeminars.map((seminar) => {
            const seminarDate = new Date(seminar.eventDate);
            const isPast = seminarDate < currentISTTime;

            return (
              <div
                key={seminar.eventId}
                className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px] relative inline-block transition-transform duration-300 ease-in-out hover:scale-105"
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-[24px] lg:text-[28px] outfit">{seminar.eventTitle}</h3>
                  <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
                    {new Date(seminar.eventDate).toLocaleDateString()}
                  </p>
                </div>
                <p className="mt-4 text-[#8D8A8A] text-sm lg:text-base montserrat font-medium">
                  {seminar.eventDescription}
                </p>

                <div className="relative mt-6">
                  <img
                    src={seminar.eventCoverImage || '/default-image.png'}
                    alt="Seminar"
                    className="rounded-[20px] w-full h-[300px] object-cover"
                  />
                  {seminar.isRegisterButtonVisible && (
                    <button
                      onClick={() => handleRegister(seminar.eventId)}
                      className={`absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base${
                        registering || isPast ? ' opacity-50 cursor-not-allowed' : ''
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

export default SeminarCard;
