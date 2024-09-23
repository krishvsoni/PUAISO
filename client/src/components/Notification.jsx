import PropTypes from 'prop-types';
import NotificationCard from "./Cards/NotificationCards/NotificationCard";

const Notification = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Notification Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-[350px] top-[-50px] md:w-[500px] p-4 lg:w-[600px] lg:top-[-20px] border-2 border-white">
        {/* Close Button */}
        <button
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
          onClick={closePopup}
        >
          &times;
        </button>
        <NotificationCard />
      </div>
    </div>
  );
};

// Define prop types for the Notification component
Notification.propTypes = {
  closePopup: PropTypes.func.isRequired, // Validation for closePopup prop
};

export default Notification;
