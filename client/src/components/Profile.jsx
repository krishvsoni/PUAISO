import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { get, post } from "../utils/API";
import { deptCodes, instituteCodes } from "../utils/memberShipID";
import { useNavigate } from "react-router-dom";

const Profile = ({ closePopup }) => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const navigate = useNavigate();

  // Predefined avatars
  const avatars = [
    "/avtaar/ironman.png", 
    "/avtaar/Marvel.png", 
    "/avtaar/MsM.png", 
    // "/avtaar/icon1.png",
    // "/avtaar/icon2.png",
    // "/avtaar/icon3.png",
    // "/avtaar/icon4.png",
    // "/avtaar/icon5.png",
    // "/avtaar/icon6.png",
    // "/avtaar/icon7.png",
    // "/avtaar/icon8.png",
  ]; 

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await get("/api/profile");
        setUserData(response.data);
      } catch (err) {
        console.error("Error details:", err.response || err.message || err);
        setError(err.response?.data?.message || err.message || "Please Sign In to view your profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();

    // Load avatar from localStorage
    const savedAvatar = localStorage.getItem("selectedAvatar");
    if (savedAvatar) {
      setSelectedAvatar(savedAvatar);
    }
  }, []);

  const handleLogout = async () => {
    try {
      await post("/api/auth/logout");
      localStorage.removeItem("token");
      localStorage.removeItem("uniqueID");
      navigate('/login');
    } catch (err) {
      console.error("Error logging out:", err.response || err.message || err);
      setError(err.response?.data?.message || err.message || "Error logging out");
    }
  };

  const handleAvatarSelect = (avatar) => {
    setSelectedAvatar(avatar);
    localStorage.setItem("selectedAvatar", avatar);
  };

  const getKeyByValue = (object, value) => {
    return value;
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black bg-opacity-30" onClick={closePopup}></div>

      <div className="relative bg-white rounded-2xl shadow-lg w-full md:w-[900px] lg:w-[800px] xl:w-[1000px] lg:h-[600px] flex flex-wrap p-8 border-2 border-gray-200">
        <div className="flex flex-col items-center justify-center w-full md:w-1/2 xl:w-1/2 p-4">
          <img
            src={selectedAvatar || "/profilephoto.png"} // Display selected avatar or default
            alt="User Avatar"
            className="w-48 h-48 rounded-full mb-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <h2 className="text-3xl font-bold text-gray-800 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            {userData ? `${userData.firstName} ${userData.lastName}` : "Loading..."}
          </h2>
          <button className="text-gray-800 font-2xl font-semibold py-3 px-8 rounded-full mt-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Member
          </button>
          <button className="bg-gray-800 text-white py-3 px-8 rounded-full mt-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" onClick={handleLogout}>
            LOGOUT
          </button>
        </div>

        <div className="flex flex-col justify-center w-full md:w-1/2 xl:w-1/2 p-4">
          {loading ? (
            <p className="text-gray-600">Loading...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <>
              <div className="mb-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                <h3 className="text-gray-800 font-semibold">Program</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg p-2 shadow-lg w-full mt-2"
                  placeholder="Enter Program"
                  defaultValue={getKeyByValue(deptCodes, userData?.department) || "N/A"}
                  readOnly
                />
              </div>
              <div className="mb-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                <h3 className="text-gray-800 font-semibold">Course</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg p-2 shadow-lg w-full mt-2"
                  placeholder="Enter Course"
                  defaultValue={getKeyByValue(instituteCodes, userData?.institute) || "N/A"}
                  readOnly
                />
              </div>
              <div className="mb-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
                <h3 className="text-gray-800 font-semibold">Enrollment</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-lg p-2 shadow-lg w-full mt-2"
                  placeholder="Enter Semester"
                  defaultValue={userData?.enrollment || "N/A"}
                  readOnly
                />
              </div>
              
              {/* Avatar Selection */}
              <div className="mb-4">
                <h3 className="text-gray-800 font-semibold mb-2">Choose Your Avatar</h3>
                <div className="flex space-x-4">
                  {avatars.map((avatar) => (
                    <img
                      key={avatar}
                      src={avatar}
                      alt="Avatar"
                      className={`w-16 h-16 rounded-full cursor-pointer ${selectedAvatar === avatar ? 'border-4 border-blue-500' : ''}`}
                      onClick={() => handleAvatarSelect(avatar)}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

Profile.propTypes = {
  closePopup: PropTypes.func.isRequired,
};

export default Profile;
