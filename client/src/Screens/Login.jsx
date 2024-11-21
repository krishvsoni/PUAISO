/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { post } from "../utils/API";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // Font Awesome icons for eye

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility

  //to handle enter when pressed sholud go to next field
  const passwordRef = useRef(null); // Reference for the password input
  const handleEmailKeyDown = (e) => {
    if (e.key === "Enter") {
      passwordRef.current.focus(); // Move focus to password field when Enter is pressed
    }
  };

  const handlePasswordKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e); // Trigger form submission when Enter is pressed in password field
    }
  };

  const handleTogglePassword = () => {
    setShowPassword((prevState) => !prevState); // Toggle password visibility
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Assuming the response contains token and uniqueID
      const response = await post("/api/auth/login", { email, password });
      const { token, uniqueID } = response.data;

      // Store token and uniqueID in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("uniqueID", uniqueID);

      // Redirect to the dashboard after login
      window.location.href = "/dashboard";
    } catch (err) {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // const handleForgetPass = async (e) => {
  //   e.preventDefault();
  //   if (!email) {
  //     alert("Please enter your email to reset your password.");
  //     return;
  //   }

  //   try {
  //     const response = await post("/api/auth/forgot-password", { email });
  //     console.log(response);
  //     alert("Password reset link has been sent to your registered email.");
  //   } catch (error) {
  //     console.error("Error sending password reset link:", error);
  //     alert("Failed to send password reset link. Please try again.");
  //   }
  // };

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
      <div className="left-part w-full lg:w-[50%] md:w-[75%] p-4 md:p-0 relative">
        <div className="absolute lg:top-[-80px] top-9 left-9 space-x-2 flex items-center text-gray-800">
          <img
            src="/logo.png"
            alt="PUAISO Logo"
            className="h-10 lg:h-12 xl:h-14"
          />
          <Link to="/">
            <p
              className="text-3xl roboto-flex font-extrabold relative inline-block transition-transform duration-300 ease-in-out hover:scale-110"
              style={{ color: "&apos;#3E3F4E&apos;" }}
            >
              PUAISO
            </p>
          </Link>
        </div>
        <div className="flex items-center justify-center lg:mt-[0px] md:mt-[100px] mt-[90px]  left-div">
          <div className="w-full lg:max-w-fit lg:p-8 px-[40px] space-y-4 rounded-md">
            <h2
              className="text-5xl md:text-8xl font-bold text-center outfit"
              style={{ color: "#3E3F4E" }}
            >
              SIGN IN
            </h2>
            <p className="text-center inter" style={{ color: "#29292B" }}>
              Please Enter your Account Details
            </p>
            {error && <p className="text-red-500 text-center">{error}</p>}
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
                  className="w-full px-3 py-2 text-sm placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 inter"
                  type="email"
                  id="email"
                  placeholder="Username@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value.toLowerCase())}
                  onKeyDown={handleEmailKeyDown} // Listen for Enter key on email input
                />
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
                    className="w-full px-3 py-2 text-sm placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 inter"
                    type={showPassword ? "text" : "password"} // Toggle between password and text
                    id="password"
                    placeholder="********"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={handlePasswordKeyDown}
                    ref={passwordRef}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-3 text-gray-600"
                    onClick={handleTogglePassword}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}{" "}
                    {/* Toggle eye icon */}
                  </button>
                </div>
              </div>
              <Link to="/forgot-password">
              <div className="text-right">
                <p
                  // onClick={handleForgetPass}
                  className="text-sm hover:text-yellow-400 hover:cursor-pointer opacity-45 inter"
                  style={{ color: "#29292B" }}
                >
                  Forget Password
                </p>
              </div>
              </Link>
            </div>
            <button
              onClick={handleSubmit}
              className="w-full px-4 py-2 text-white bg-black rounded-full focus:outline-none hover:bg-gray-800 inter font-semibold"
              disabled={loading}
            >
              {loading ? "Loading..." : "Submit"}
            </button>
            <div className="text-center w-full">
              <Link to="/signup">
                <button
                  className="w-full px-4 py-2 bg-white bg-opacity-20 border-white border-2 rounded-full focus:outline-none inter font-semibold"
                  style={{ color: "#29292B" }}
                >
                  Sign Up
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="right-part w-full lg:w-[50%] md:w-[75%] lg:p-4 p-4 md:p-0 flex flex-col items-center justify-center right-div md:pt-10 lg:pt-0">
        <div
          className="min-h-fit min-w-full p-4 bg-cover bg-center bg-no-repeat rounded-3xl"
          style={{
            backgroundImage: "url('/rightbg.png')",
            backgroundSize:
              window.innerWidth < 768
                ? "100% 100%" // For mobile screens (below 768px)
                : window.innerWidth >= 768 && window.innerWidth < 1024
                ? "calc(100% - 0px) 100%" // For tablet screens (768px - 1024px)
                : "calc(100% - 90px) 100%", // For laptop/desktop screens (1024px and above),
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
            <div className="w-full md:w-[600px]">
              <p
                className="mt-4 text-lg md:text-[17px] text-start outfit"
                style={{ color: "#858585" }}
              >
                Welcome to our AI Community, a hub for passionate minds
                dedicated to exploring and advancing artificial intelligence.
                Our platform fosters collaboration, learning, and innovation,
                bringing together individuals from all levels of expertise. Join
                us to connect, share ideas, and be at the forefront of AI
                future.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <img
              src="/aiimage.png"
              alt="AI Future"
              className="w-full max-w-md mx-auto md:max-w-lg"
            />
          </div>
        </div>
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

export default Login;
