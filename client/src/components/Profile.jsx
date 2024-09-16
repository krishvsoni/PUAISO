import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { get, post } from "../utils/API";
import { deptCodes, instituteCodes } from "../utils/memberShipID";
import { useNavigate } from "react-router-dom";

const Profile = ({ closePopup }) => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await get("/api/profile");
        setUserData(response.data);
      } catch (err) {
        console.error("Error details:", err.response || err.message || err);
        setError(err.response?.data?.message || err.message || "Error fetching profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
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

  const getKeyByValue = (object, value) => {
    return value;
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="absolute inset-0 bg-black bg-opacity-30"
        onClick={closePopup}
      ></div>

      <div className="relative bg-white rounded-2xl shadow-lg w-full md:w-[700px] lg:w-[500px] xl:w-[600px] sm:w-[300px] lg:h-[400px] flex flex-wrap p-4 border-2 border-gray-200">
        <div className="flex flex-col items-center justify-center w-full md:w-1/2 xl:w-1/2 p-4">
          <img
            src="/profilephoto.png"
            alt="User Avatar"
            className="w-32 h-32 rounded-full mb-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110"
          />
          <h2 className="text-2xl font-bold text-gray-800 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            {userData ? `${userData.firstName} ${userData.lastName}` : "Loading..."}
          </h2>
          <button className=" text-gray font-6xl font-semibold py-2 px-6 rounded-full mt-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110">
            Member
          </button>
          <button className="bg-gray-800 text-white py-2 px-6 rounded-full mt-4 relative inline-block transition-transform duration-300 ease-in-out hover:scale-110" onClick={handleLogout}>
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
              {/* <button className="bg-gray-800 text-white font-semibold py-2 px-6 rounded-lg mt-8 w-full">
                Change Password
              </button> */}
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
