import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    if (element.value && index < otp.length - 1) {
      element.nextSibling?.focus();
    } else if (!element.value && index > 0) {
      element.previousSibling?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");

    try {
      const response = await axios.post("/api/auth/verify-otp", {
        email,
        otp: enteredOtp,
      });

      if (response.data.success) {
        navigate("/dashboard"); 
      } else {
        setError(response.data.error || "Invalid OTP. Please try again.");
      }
    } catch (error) {
      setError("An error occurred while verifying the OTP. Please try again.");
    }
  };

  const handleResendOtp = async () => {
    try {
      const response = await axios.post("/api/auth/send-otp", {
        email,
      });

      if (response.data.message) {
        setSuccess(true);
        setError(null);
        alert(response.data.message); 
      } else {
        setError("Failed to resend OTP. Please try again.");
      }
    } catch (error) {
      setError("An error occurred while resending the OTP. Please try again.");
    }
  };

  return (
    <>
      <div className="flex flex-col justify-center h-screen bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen">
        <div className="absolute top-9 left-9 flex">
          <div className="flex w-fit gap-2 items-center text-gray-800">
            <img
              src="/logo.png"
              alt="PUAISO Logo"
              className="h-10 lg:h-12 xl:h-14"
            />
            <Link to="/">
              <p
                className="text-3xl roboto-flex font-extrabold"
                style={{ color: "#3E3F4E" }}
              >
                PUAISO
              </p>
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="text-center">
            <h1
              className="text-5xl md:text-8xl font-bold outfit"
              style={{ color: "#3E3F4E" }}
            >
              VERIFICATION
            </h1>
            <p className="outfit mt-2" style={{ color: "#29292B" }}>
              Please Enter 4-Digit OTP
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col items-center space-y-3"
          >
            <div className="flex space-x-4">
              {otp.map((data, index) => (
                <input
                  className="w-14 h-14 md:w-18 md:h-18 text-2xl text-center border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
                  type="text"
                  name="otp"
                  maxLength="1"
                  key={index}
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onFocus={(e) => e.target.select()}
                />
              ))}
            </div>

            {error && (
              <p className="mt-4 text-sm text-red-600">{error}</p>
            )}
            {success && (
              <p className="mt-4 text-sm text-green-600">OTP resent successfully.</p>
            )}

            <div
              className="flex justify-end w-full px-8 text-sm inter opacity-45"
              style={{ color: "#29292B" }}
            >
              <a href="#" onClick={handleResendOtp} className="hover:text-blue-800 underline">
                Resend
              </a>
            </div>

            <button
              type="submit"
              className="w-64 md:w-72 py-3 text-white bg-black rounded-full focus:outline-none inter font-semibold hover:bg-gray-800"
            >
              Submit
            </button>

            <button
              className="w-full px-4 py-2 bg-white bg-opacity-20 border-white border-2 rounded-full focus:outline-none inter font-semibold"
              style={{ color: "#29292B" }}
            >
              Sign In
            </button>
          </form>

          <div className="text-center flex items-center justify-end mt-12">
            <p className="text-2xl font-extrabold roboto-flex" style={{ color: "#29292B" }}>
              Verified
            </p>
            <img
              src="/verified.png"
              alt="Verified Icon"
              className="inline-block ml-2 w-10 h-10"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Otp;
