import React from "react";

const Notification = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Notification Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-[700px] h-[400px] p-8 ml-[570px] mb-[100px] border-2 border-white">
        <div className="flex flex-col justify-around h-full">
          {/* Notification Item 1 */}
          <div className="flex items-center">
            <img
              src="/notifyphoto.png"
              alt="Notification Avatar"
              className="w-[80px] h-[80px] rounded-full mr-4"
            />
            <div>
              <h3 className="text-black font-semibold">Title 1</h3>
              <input
                type="text"
                className="border border-gray-300 rounded-[15px] p-3 text-gray-800 shadow-lg w-[500px] mt-2"
                defaultValue="info will be displayed here"
                readOnly
              />
            </div>
          </div>

          {/* Notification Item 2 */}
          <div className="flex items-center">
            <img
              src="/notifyphoto.png"
              alt="Notification Avatar"
              className="w-[80px] h-[80px] rounded-full mr-4"
            />
            <div>
              <h3 className="text-black font-semibold">Title 2</h3>
              <input
                type="text"
                className="border border-gray-300 rounded-[15px] p-3 text-gray-800 shadow-lg w-[500px] mt-2"
                defaultValue="info will be displayed here"
                readOnly
              />
            </div>
          </div>

          {/* Notification Item 3 */}
          <div className="flex items-center">
            <img
              src="/notifyphoto.png"
              alt="Notification Avatar"
              className="w-[80px] h-[80px] rounded-full mr-4"
            />
            <div>
              <h3 className="text-black font-semibold">Title 3</h3>
              <input
                type="text"
                className="border border-gray-300 rounded-[15px] p-3 text-gray-800 shadow-lg w-[500px] mt-2"
                defaultValue="info will be displayed here"
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notification;
