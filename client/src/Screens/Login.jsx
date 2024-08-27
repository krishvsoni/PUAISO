import React, { useState } from 'react'
import { Link } from 'react-router-dom';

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
            <div className="flex flex-col md:flex-row min-h-screen w-full bg-gradient-to-b from-purple-100 to-blue-100 justify-center items-center">
                {/* Left Part */}
                <div className="left-part w-full md:w-[50%] p-4 md:p-0 ">
                    <div className="absolute top-9 left-9 flex ">
                        <div className="flex w-fit gap-2 items-center text-gray-800 ">
                            <img src="/logo.png" alt="PUAISO Logo" />
                            <Link to="/"><p className="text-3xl font-bold text-gray-800">PUAISO</p></Link>
                        </div>
                    </div>
                    <div className="flex items-center justify-center">
                        <div className="w-full max-w-fit p-8 space-y-4 rounded-md">
                            <h2 className="text-5xl md:text-8xl font-bold text-center text-gray-800">SIGN IN</h2>
                            <p className="text-center text-gray-600">Please Enter your Account Details</p>
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-2 text-sm text-gray-600" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        className="w-full px-3 py-2 text-sm text-gray-900 placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        type="email"
                                        id="email"
                                        placeholder="Username@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block mb-2 text-sm text-gray-600" htmlFor="password">
                                        Password
                                    </label>
                                    <input
                                        className="w-full px-3 py-2 text-sm text-gray-900 placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                        type="password"
                                        id="password"
                                        placeholder="********"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>

                                <div className="text-right">
                                    <a href="#" className="text-sm text-gray-400 hover:text-blue-800 underline">
                                        Forget Password
                                    </a>
                                </div>
                            </div>

                            <div>
                                <Link to="/dashboard">
                                <button
                                    onClick={handleSubmit}
                                    className="w-full px-4 py-2 text-white bg-black rounded-full focus:outline-none hover:bg-gray-800"
                                >
                                    Submit
                                </button></Link>
                            </div>

                            <div className="text-center w-full">
                                <Link to="/signup"><a
                                    href="#"
                                    className="w-full text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-full focus:outline-none"
                                >
                                    Sign Up
                                </a></Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Part */}
                <div className="right-part w-full md:w-[50%] p-4 md:p-0 flex flex-col items-center justify-center ">
                    <div className="min-h-fit min-w-fit p-4 bg-cover bg-center bg-no-repeat rounded-3xl bg-[url('/rightbg.png')]">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-3xl md:text-5xl font-bold text-gray-800 text-start">
                                AI Society <br /> Explore Future.
                            </h1>
                            <div className="w-full md:w-[600px]">
                                <p className="mt-4 text-gray-600 text-lg md:text-[17px] text-start">
                                    &ldquo; We envision a world where AI and Web3 converge to create a decentralized
                                    and intelligent ecosystem. This synergy will enable unprecedented advancements
                                    in automation, decision-making, and digital interactions, empowering individuals
                                    and organizations alike. &rdquo;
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
}

export default Login;