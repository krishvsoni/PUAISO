import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { get } from "../utils/API";  

const Profile = ({ closePopup }) => {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token")?.trim();
        if (!token) {
          throw new Error("Token is missing");
        }

        console.log("Token:", token);

        const response = await get("/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("API Response:", response);

        setUserData(response.data);
      } catch (err) {
        console.error("Error details:", err.response || err.message || err);
        setError(
          err.response?.data?.message || err.message || "Error fetching profile data"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="absolute inset-0 bg-black bg-opacity-20"
        onClick={closePopup}
      ></div>

      <div className="relative backdrop-blur-[50px] rounded-2xl shadow-lg w-full md:w-[700px] lg:w-[500px] xl:w-[600px] sm:w-[300px] lg:h-[400px] flex flex-wrap p-2 border-2 border-white xl:right-[-380px] lg:top-[-70px] top-[-10px]">
        <div className="flex flex-col items-center justify-center w-full md:w-1/2 xl:w-1/2">
          <img
            src="/profilephoto.png"
            alt="User Avatar"
            className="w-32 h-32 rounded-full mb-4"
          />
          <h2 className="text-2xl outfit font-bold text-[#3E3F4E]">
            {userData ? `${userData.firstName} ${userData.lastName}` : "Loading..."}
          </h2>
          <button className="bg-[#1A1A1F] outfit text-white py-2 px-6 rounded-full mt-4">
            Member
          </button>
          <button className="mt-8 text-xl font-bold outfit text-[#3E3F4E]">
            LOGOUT?
          </button>
        </div>

        <div className="flex flex-col justify-center w-full md:w-1/2 xl:w-1/2 lg:px-0 px-9 mb-2 md:ml-0 xl:ml-0">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <>
              <div className="mb-4">
                <h3 className="text-[#3E3F4E] outfit">Program</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-[15px] p-2 inter shadow-lg w-full xl:w-[250px] sm:w-full mt-2"
                  placeholder="Enter Program"
                  defaultValue={userData?.department || "N/A"}
                />
              </div>
              <div className="mb-4">
                <h3 className="text-[#3E3F4E] outfit">Course</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-[15px] p-2 inter shadow-lg w-full xl:w-[250px] sm:w-full mt-2"
                  placeholder="Enter Course"
                  defaultValue={userData?.institute || "N/A"}
                />
              </div>
              <div className="mb-4">
                <h3 className="text-[#3E3F4E] outfit">Semester</h3>
                <input
                  type="text"
                  className="border border-gray-300 rounded-[15px] p-2 inter shadow-lg w-full xl:w-[250px] sm:w-full mt-2"
                  placeholder="Enter Semester"
                  defaultValue={userData?.enrollment || "N/A"}
                />
              </div>
              <button className="bg-[#29292B] inter font-semibold text-white py-2 px-6 rounded-[15px] mt-8 w-full xl:w-[250px] sm:w-full">
                Change Password
              </button>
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
