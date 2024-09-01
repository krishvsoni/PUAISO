import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../utils/API"; 
import Select from 'react-select';
import { deptCodes, instituteCodes } from '../../../server/src/memberShipID.js'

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

      if (response.success) {
        console.log("OTP sent successfully!");
        localStorage.setItem("email", email); 
        navigate("/otp"); 
      } else {
        setErrorMessage(response.message || "Failed to send OTP.");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      setErrorMessage("An error occurred. Please try again.");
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
                  PUAISO
                </p>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center lg:mt-[0px] mt-[90px]">
            <div className="w-full max-w-fit p-8 space-y-4 rounded-md">
              <h2
                className="text-5xl md:text-8xl font-bold text-center outfit"
                style={{ color: "#3E3F4E" }}
              >
                SIGN UP
              </h2>
              <p className="text-center inter" style={{ color: "#29292B" }}>
                Please Enter your Account Details
              </p>
              <div className="space-y-4">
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
                    {/* <select
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      id="institute"
                      value={institute}
                      onChange={(e) => setInstitute(e.target.value)}
                    >
                      <option value="">Select Institute</option>
                      {Object.entries(instituteCodes).map(([key, value]) => (
                        <option key={key} value={value}>
                          {key}
                        </option>
                      ))}
                    </select> */}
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
                    {/* <select
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      id="department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                    >
                      <option value="">Select Department</option>
                     {Object.entries(deptCodes).map(([key, value]) => (
                        <option key={key} value={value}>
                          {key}
                        </option>
                      ))}
                    </select> */}
                    <Select
                      className="w-full"
                      classNamePrefix="react-select"
                      id="department"
                      value={departmentOptions.find(option => option.value === department)}
                      onChange={(selectedOption) => setDepartment(selectedOption.value)}
                      options={departmentOptions}
                      placeholder="Select Department"
                      isSearchable
                    />
                  </div>

                  <div className="w-full md:w-1/2 px-2">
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

                  <div className="w-full md:w-1/2 px-2">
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
                      placeholder="********"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                <div className="text-right">
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-blue-800 underline opacity-45 inter"
                    style={{ color: "#29292B" }}
                  >
                    Forget Password
                  </a>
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
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="text-right">
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-blue-800 underline opacity-45 inter"
                  style={{ color: "#29292B" }}
                >
                  Forget Password
                </a>
              </div>
            </div>

            <div>
              <button
                onClick={handleSubmit}
                className="w-full px-4 py-2 text-white inter font-semibold bg-black rounded-full focus:outline-none hover:bg-gray-800"
              >
                Send OTP
              </button>
            </div>

            <div className="text-center w-full">
              <Link to="/login">
                <button
                  className="w-full px-4 py-2 bg-white bg-opacity-20 border-white border-2 rounded-full focus:outline-none inter font-semibold"
                  style={{ color: "#29292B" }}
                >
                  Sign In
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="right-part w-full md:w-[50%] lg:p-4 p-4 md:p-0 flex flex-col items-center justify-center">
        <div
          className="min-h-fit min-w-full p-4 bg-cover bg-center bg-no-repeat rounded-3xl"
          style={{
            backgroundImage: "url('/rightbg.png')",
            backgroundSize:
              window.innerWidth < 768
                ? "100% 100%"
                : "calc(100% - 98px) 100%",
            backgroundPosition: "left center",
          }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h1
              className="text-3xl md:text-5xl font-bold outfit text-start"
              style={{ color: "#3E3F4E" }}
            >
              AI Society <br /> Explore Future.
            </h1>
            <br />
            <div className="w-full md:w-[600px]">
              <p
                className="mt-4 text-lg md:text-[17px] text-start outfit"
                style={{ color: "#858585" }}
              >
                <span
                  className="text-[70px] md:text-[70px] font-black inter text-start leading-none"
                  style={{
                    color: "#3E3F4E",
                    display: "inline-block",
                    marginRight: "-10px",
                  }}
                ></span>
                <span className="ml-[-18px]">
                  We envision a world where AI and Web3 converge to create a
                  decentralized and intelligent ecosystem. This synergy will
                  enable unprecedented advancements in automation,
                  decision-making, and digital interactions, empowering
                  individuals and organizations alike. &rdquo;
                </span>
              </p>
            </div>
          </div>
          <div className="mt-8">
            <img
              src="/aiimage2.png"
              alt="AI Future"
              className="w-full max-w-md mx-auto md:max-w-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;