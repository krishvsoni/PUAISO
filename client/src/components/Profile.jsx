import React from "react";

const Profile = ({ closePopup }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Blurred background */}
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup} // Close the popup when clicking on the background
      ></div>

      {/* Profile Popup Content */}
      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-[700px] h-[500px] flex p-8 ml-[700px] border-2 border-white">
        {/* Left side: Avatar and user details */}
        <div className="flex flex-col items-center justify-center w-1/2">
          <img
            src="/profilephoto.png"
            alt="User Avatar"
            className="w-32 h-32 rounded-full mb-4"
          />
          <h2 className="text-2xl font-bold text-black">USERNAME</h2>
          <button className="bg-black text-white py-2 px-6 rounded-full mt-4">
            Member
          </button>
          <button className="mt-8 text-xl font-semibold text-black">
            LOGOUT?
          </button>
        </div>

        {/* Right side: Profile details */}
        <div className="flex flex-col justify-center w-1/2 ml-8">
          <div className="mb-4">
            <h3 className="text-black">Program</h3>
            <input
              type="text"
              className="border border-gray-300 rounded-[15px] p-2 text-gray-800 shadow-lg w-[250px] mt-2"
              placeholder="Enter Program"
              defaultValue="XYZ"
            />
          </div>
          <div className="mb-4">
            <h3 className="text-black">Course</h3>
            <input
              type="text"
              className="border border-gray-300 rounded-[15px] p-2 text-gray-800 shadow-lg w-[250px] mt-2"
              placeholder="Enter Course"
              defaultValue="----"
            />
          </div>
          <div className="mb-4">
            <h3 className="text-black">Semester</h3>
            <input
              type="text"
              className="border border-gray-300 rounded-[15px] p-2 text-gray-800 shadow-lg w-[250px] mt-2"
              placeholder="Enter Semester"
              defaultValue="----"
            />
          </div>
          <button className="bg-black text-white py-2 px-6 rounded-[15px] mt-8 w-[250px]">
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
