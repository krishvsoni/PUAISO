import { useEffect, useState } from 'react';
import { get } from '../../../utils/API'; 

const SeminarCard = () => {
  const [seminars, setSeminars] = useState([]);

  useEffect(() => {
    const fetchSeminars = async () => {
      try {
        const response = await get('/api/events');
        const events = response.data;

        const filteredSeminars = events.filter(event => event.eventType === 'Seminar');
        setSeminars(filteredSeminars);
      } catch (error) {
        console.error('Error fetching seminars:', error);
      }
    };

    fetchSeminars();
  }, []);

  return (
    <div className="flex lg:flex-nowrap space-x-6 lg:px-0 px-4">
      {seminars.map((seminar, index) => (
        <div
          key={index}
          className="bg-white rounded-[30px] shadow-lg p-6 relative min-w-[350px] w-full sm:w-[48%] lg:w-[30%] flex-grow"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-[24px] lg:text-[28px] outfit">
              {seminar.eventTitle}
            </h3>
            <p className="text-[#8D8A8A] montserrat font-medium text-right mt-2 ml-2">
              {new Date(seminar.eventDate).toLocaleDateString()} 
              <br />
              {seminar.eventTime}
            </p>
          </div>

          <p className="mt-4 text-[#8D8A8A] montserrat font-medium text-sm lg:text-base">
            {seminar.eventDescription}
          </p>

          <div className="relative mt-6">
            <img
              src={seminar.eventCoverImage}
              alt="Event"
              className="rounded-[20px] w-full h-auto object-cover"
            />
            {seminar.isRegisterButtonVisible && (
              <button className="absolute bottom-4 right-4 px-4 py-2 bg-[#29292B] text-white rounded-[30px] text-sm lg:text-base">
                Register
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SeminarCard;
