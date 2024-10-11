import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../utils/API";
import { deptCodes, instituteCodes } from "../utils/memberShipID";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Import icons

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [institute, setInstitute] = useState("");
  const [department, setDepartment] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [instituteSearch, setInstituteSearch] = useState("");
  // eslint-disable-next-line no-unused-vars
  const [departmentSearch, setDepartmentSearch] = useState("");

  //to handle enter when pressed go to next field
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);
  const phoneNumberRef = useRef(null);
  const enrollmentRef = useRef(null);
  const instituteRef = useRef(null);
  const departmentRef = useRef(null);
  const passwordRef = useRef(null);
  const handleKeyDown = (e, nextFieldRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      nextFieldRef.current.focus();
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // Name regex (only alphabets)
    const nameRegex = /^[A-Za-z]+$/;
    // Phone number regex (10 digits)
    const phoneRegex = /^\d{10}$/;

    if (!emailRegex.test(email)) {
      setErrorMessage("Invalid email format.");
      setIsLoading(false);
      return;
    }
    if (!nameRegex.test(firstName) || !nameRegex.test(lastName)) {
      setErrorMessage(
        "First name and last name should contain only alphabets."
      );
      setIsLoading(false);
      return;
    }
    if (!phoneRegex.test(phoneNumber) || phoneNumber !== 10) {
      setErrorMessage("Phone number should be exactly 10 digits.");
      setIsLoading(false);
      return;
    }
    if (password.length <= 8) {
      setErrorMessage("Password should be exactly 6 characters long.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await post("/api/auth/send-otp", { email });
      console.log(response.data);

      navigate("/otp", {
        state: {
          email,
          firstName,
          lastName,
          enrollment,
          whatsappNumber: phoneNumber,
          institute,
          department,
          password,
        },
      });
    } catch (error) {
      console.error("Error sending OTP:", error);
      setErrorMessage("Failed to send OTP. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const instituteOptions = Object.entries(instituteCodes)
    .filter(([key]) =>
      key.toLowerCase().includes(instituteSearch.toLowerCase())
    )
    .map(([key, value]) => (
      <option key={value.id} value={value.code}>
        {key}
      </option>
    ));

  const departmentOptions = Object.entries(deptCodes)
    .filter(([key]) =>
      key.toLowerCase().includes(departmentSearch.toLowerCase())
    )
    .map(([key, value]) => (
      <option key={value.id} value={value.code}>
        {key}
      </option>
    ));

  const PRSfadeInRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetClass = entry.target.classList;
            if (targetClass.contains("left-div")) {
              targetClass.add("slide-in-left");
            } else if (targetClass.contains("right-div")) {
              targetClass.add("slide-in-right");
            }
          }
        });
      },
      { threshold: 0.1 }
    );
    const PRSfadeInElement = PRSfadeInRef.current;
    if (PRSfadeInElement) {
      const leftDiv = PRSfadeInElement.querySelector(".left-div");
      const rightDiv = PRSfadeInElement.querySelector(".right-div");

      if (leftDiv) observer.observe(leftDiv);
      if (rightDiv) observer.observe(rightDiv);
    }
    return () => {
      if (PRSfadeInElement) {
        const leftDiv = PRSfadeInElement.querySelector(".left-div");
        const rightDiv = PRSfadeInElement.querySelector(".right-div");

        if (leftDiv) observer.unobserve(leftDiv);
        if (rightDiv) observer.unobserve(rightDiv);
      }
    };
  }, []);

  return (
    <div
      ref={PRSfadeInRef}
      className="flex flex-col lg:flex-row min-h-screen w-full bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen justify-center items-center px-4"
    >
      <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0">
        <div className="absolute top-9 left-9 flex">
          <div className="flex w-fit gap-2 items-center text-gray-800">
            <img
              src="/logo.png"
              alt="PUAISO Logo"
              className="h-10 lg:h-12 xl:h-14"
            />
            <Link to="/">
              <p
                className="text-3xl roboto-flex font-extrabold relative inline-block transition-transform duration-300 ease-in-out hover:scale-110"
                style={{ color: "#3E3F4E" }}
              >
                PUAISO
              </p>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center lg:mt-[0px] mt-[90px] left-div">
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
                    onKeyDown={(e) => handleKeyDown(e, firstNameRef)}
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
                      onKeyDown={(e) => handleKeyDown(e, lastNameRef)}
                      ref={firstNameRef}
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
                      onKeyDown={(e) => handleKeyDown(e, phoneNumberRef)}
                      ref={lastNameRef}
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
                      onKeyDown={(e) => handleKeyDown(e, enrollmentRef)}
                      ref={phoneNumberRef}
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
                      onKeyDown={(e) => handleKeyDown(e, instituteRef)}
                      ref={enrollmentRef}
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
                    <select
                      className="w-full px-3 py-2 text-sm inter border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      id="institute"
                      value={institute}
                      onChange={(e) => setInstitute(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, departmentRef)}
                      ref={instituteRef}
                    >
                      <option value="">Select Institute</option>
                      {instituteOptions}
                    </select>
                  </div>

                  <div className="w-full md:w-1/2 px-2">
                    <label
                      className="block mb-2 text-sm inter"
                      style={{ color: "#3E3F4E" }}
                      htmlFor="department"
                    >
                      Department
                    </label>
                    <select
                      className="w-full px-3 py-2 text-sm inter border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      id="department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, passwordRef)}
                      ref={departmentRef}
                    >
                      <option value="">Select Department</option>
                      {departmentOptions}
                    </select>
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
                  <div className="relative">
                    <input
                      className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      type={showPassword ? "text" : "password"} // Conditionally change input type
                      id="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      ref={passwordRef}
                      onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
                    />
                    <div
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5 cursor-pointer"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2 text-white bg-black rounded-full focus:outline-none hover:bg-gray-800 inter mt-5  font-semibold"
                disabled={isLoading}
              >
                {isLoading ? "Sending OTP..." : "Sign Up"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="md:flex lg:w-[50%] md:w-[75%] lg:h-screen h-[300px] md:h-[500px] w-[300px] relative right-div">
        <img
          src="/aiimage2.png"
          alt="Illustration"
          className="absolute inset-0 object-fit w-full h-full"
        />
      </div>
      <style>
        {`
            /* Initial state for both divs */
            .left-div, .right-div {
              opacity: 0;
              transform: translateX(0); /* Default no movement */
              transition: opacity 1s ease-out, transform 1s ease-out;
            }
            
            /* Left div slides in from left */
            .left-div.slide-in-left {
              opacity: 1;
              transform: translateX(0); /* Move back to its original position */
            }
            
            .left-div {
              transform: translateX(-90px); /* Start slightly off the left side */
            }
            
            /* Right div slides in from right */
            .right-div.slide-in-right {
              opacity: 1;
              transform: translateX(0); /* Move back to its original position */
            }
            
            .right-div {
              transform: translateX(90px); /* Start slightly off the right side */
            }
          `}
      </style>
    </div>
  );
};

export default SignUp;
