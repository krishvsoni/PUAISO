import { useState } from 'react';
import { Link } from "react-router-dom";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Email:", email);
        console.log("Password:", newPassword);  // Corrected variable name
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
                            Forgot Password
                        </h1>
                    </div>

                    <form
                        onSubmit={handleSubmit}  // Uncomment the submit handler
                        className="mt-8 items-center space-y-5"
                    >
                        <div className="flex flex-col">
                            <label
                                className="block mb-2 text-lg inter font-bold"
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
                        <div className="flex flex-col">
                            <label
                                className="block mb-2 text-lg inter font-bold"
                                style={{ color: "#3E3F4E" }}
                                htmlFor="newPassword"  // Correct the htmlFor attribute
                            >
                                New Password
                            </label>
                            <input
                                className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                type="password"  // Correct the input type
                                id="newPassword"
                                placeholder="********"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-64 md:w-72 py-3 text-white bg-black rounded-full focus:outline-none inter font-semibold hover:bg-gray-800"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default ForgotPassword;
