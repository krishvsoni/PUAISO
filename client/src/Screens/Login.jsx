import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row min-h-screen w-full bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen justify-center items-center px-4">
        {/* Left Part */}
        <div className="left-part w-full md:w-[50%] p-4 md:p-0 ">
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
          <div className="flex items-center justify-center lg:mt-[0px] mt-[90px]">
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
                    // style={{ color: "#D9D9D9" }}
                    type="email"
                    id="email"
                    placeholder="Username@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                  <input
                    className="w-full px-3 py-2 text-sm placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 inter"
                    // style={{ color: "#D9D9D9" }}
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
                    className="text-sm hover:text-blue-800 underline opacity-45 inter"
                    style={{ color: "#29292B" }}
                  >
                    Forget Password
                  </a>
                </div>
              </div>

              <div>
                <Link to="/dashboard">
                  <button
                    onClick={handleSubmit}
                    className="w-full px-4 py-2 text-white bg-black rounded-full focus:outline-none hover:bg-gray-800 inter font-semibold"
                  >
                    Submit
                  </button>
                </Link>
              </div>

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

        {/* Right Part */}
        <div className="right-part w-full md:w-[50%] lg:p-4 p-4 md:p-0 flex flex-col items-center justify-center">
          <div
            className="min-h-fit min-w-full p-4 bg-cover bg-center bg-no-repeat rounded-3xl"
            style={{
              backgroundImage: "url('/rightbg.png')",
              backgroundSize:
                window.innerWidth < 768
                  ? "100% 100%"
                  : "calc(100% - 98px) 100%", // Adjust based on screen width
              backgroundPosition: "left center", // Align the image to the left and vertically center it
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
                  >
                    "
                  </span>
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
            <div className="mt-12">
              <img
                src="/aiimage.png"
                alt="AI Future"
                className="w-full max-w-md mx-auto md:max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
