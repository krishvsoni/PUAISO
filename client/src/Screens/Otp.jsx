import React, { useState } from "react";
import { Link } from "react-router-dom";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(4).fill(""));

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    // Focus next input
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Entered OTP is:", otp.join(""));
  };

  return (
    <>
      <div className="flex flex-col justify-center h-screen bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen">
        <div className="absolute top-9 left-9 flex ">
          <div className="flex w-fit gap-2 items-center text-gray-800 ">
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
              {otp.map((data, index) => {
                return (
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
                );
              })}
            </div>

            <div
              className="flex justify-end w-full px-8 text-sm inter opacity-45"
              style={{ color: "#29292B" }}
            >
              <a href="#" className="hover:text-blue-800 underline">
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
            <p className="text-2xl font-extrabold roboto-flex" style={{ color: "#29292B" }}>Verified</p>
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
