import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../utils/API"; 
import Select from 'react-select';
import { deptCodes, instituteCodes } from '../../../server/src/memberShipID.js';

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate(); 

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [institute, setInstitute] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await post("/api/auth/send-otp", { email });
      console.log(response.data);
      
      // Navigate to the OTP page with the email passed as state
      navigate("/otp",  { state: { email, firstName, lastName, enrollment, whatsappNumber: phoneNumber, institute, department, password } });
    } catch (error) {
      console.error("Error sending OTP:", error);
      setErrorMessage("Failed to send OTP. Please try again.");
    }
  };

  const instituteOptions = Object.entries(instituteCodes).map(([key, value]) => ({
    value,
    label: key,
  }));

  const departmentOptions = Object.entries(deptCodes).map(([key, value]) => ({
    value,
    label: key,
  }));

  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen justify-center items-center px-4">
      <div className="left-part w-full md:w-[50%] p-4 md:p-0">
        <div className="absolute top-9 left-9 flex">
          <div className="flex w-fit gap-2 items-center text-gray-800">
            <img src="/logo.png" alt="PUAISO Logo" className="h-10 lg:h-12 xl:h-14" />
            <Link to="/">
              <p className="text-3xl roboto-flex font-extrabold" style={{ color: "#3E3F4E" }}>
                PUAISO
              </p>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center lg:mt-[0px] mt-[90px]">
          <div className="w-full max-w-fit p-8 space-y-4 rounded-md">
            <h2 className="text-5xl md:text-8xl font-bold text-center outfit" style={{ color: "#3E3F4E" }}>
              SIGN UP
            </h2>
            <p className="text-center inter" style={{ color: "#29292B" }}>
              Please Enter your Account Details
            </p>
            {errorMessage && (
              <p className="text-red-500 text-center">{errorMessage}</p>
            )}
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <div>
                  <label
                    className="block mb-2 text-sm inter"
                    style={{ color: "#3E3F4E" }}
                    htmlFor="email"
                  >
                    Email
                  </label>
                  <input
                    className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    type="email"
                    id="email"
                    placeholder="Username@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap -mx-2">
                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="firstName"
                    >
                      First Name
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type="text"
                      id="firstName"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="lastName"
                    >
                      Last Name
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type="text"
                      id="lastName"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="phoneNumber"
                    >
                      Phone Number
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type="text"
                      id="phoneNumber"
                      placeholder="Phone Number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="enrollment"
                    >
                      Enrollment
                    </label>
                    <input
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type="text"
                      id="enrollment"
                      placeholder="Enrollment"
                      value={enrollment}
                      onChange={(e) => setEnrollment(e.target.value)}
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="institute"
                    >
                      Institute
                    </label>
                    <Select
                      className="w-full"
                      id="institute"
                      value={instituteOptions.find(option => option.value === institute)}
                      onChange={(selectedOption) => setInstitute(selectedOption.value)}
                      options={instituteOptions}
                      placeholder="Select Institute"
                      isSearchable
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="department"
                    >
                      Department
                    </label>
                    <Select
                      className="w-full"
                      id="department"
                      value={departmentOptions.find(option => option.value === department)}
                      onChange={(selectedOption) => setDepartment(selectedOption.value)}
                      options={departmentOptions}
                      placeholder="Select Department"
                      isSearchable
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block mb-2 text-sm inter"
                    style={{ color: "#3E3F4E" }}
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <input
                    className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    type="password"
                    id="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 text-white inter font-semibold bg-black rounded-full focus:outline-none hover:bg-gray-800"
                  >
                    Send OTP
                  </button>
                </div>

                <div className="text-center w-full">
                  <Link to="/login">
                    <button className="w-full px-4 py-2 bg-white bg-opacity-20 border-white border-2 rounded-full focus:outline-none inter font-semibold" style={{ color: "#29292B" }}>
                      Sign In
                    </button>
                  </Link>
                </div>

                <p className="text-center text-gray-600">
                  Already have an account?{" "}
                  <Link to="/login" className="text-blue-500 hover:underline">
                    Log in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;