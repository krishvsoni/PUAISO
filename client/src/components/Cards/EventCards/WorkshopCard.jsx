import  { useEffect, useState } from 'react';
import { get } from '../../../utils/API'; // Adjust the import path if needed

const WorkshopCard = () => {
  const [workshops, setWorkshops] = useState([]);

  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        // Fetch events from the backend using the get function from api.jsx
        const response = await get('/api/events');
        const events = response.data;

        // Filter workshops from the events
        const filteredWorkshops = events.filter(event => event.eventType === 'Workshop');
        setWorkshops(filteredWorkshops);
      } catch (error) {
        console.error('Error fetching workshops:', error);
      }
    };

    fetchWorkshops();
  }, []);

  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4">
      {workshops.map((workshop, index) => (
        <div
          key={index}
          className="bg-white rounded-[30px] shadow-lg p-6 min-w-[350px]"
        >
          {/* Event Title and Date */}
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">
              {workshop.eventTitle}
            </h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {new Date(workshop.eventDate).toLocaleDateString()} {/* Format date */}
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
              src={workshop.eventCoverImage}
              alt="Event"
              className="rounded-[20px] w-full h-auto object-cover"
            />
            {workshop.isRegisterButtonVisible && (
              <button className="absolute bottom-4 right-4 px-4 py-2 bg-gray-800 text-white rounded-[30px] text-sm lg:text-base">
                Register
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkshopCard;
