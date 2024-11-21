import { useState } from 'react';
import { Link, useNavigate, useParams } from "react-router-dom";
import { post } from '../utils/API';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
// import { set } from 'mongoose';

function ResetPassword() {
    // const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const { token } = useParams();

    const handleTogglePassword = () => {
        setShowPassword((prevState) => !prevState); // Toggle password visibility
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!newPassword) {
            alert("Please enter your newPassowrd to reset your password.");
            return;
        }

        setLoading(true);

        try {
            const response = await post(`/api/auth/reset-password/${token}`, { password: newPassword });
            console.log(response);
            //   alert(`Password reset link has been sent to ${email}.`);
            if (response.status === 200) {
                setMessage("Password reset successful. Redirecting to login page...");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            }
        } catch (error) {
            console.error("Failed to reset password:", error);
            alert("Failed to reset password. Please try again.");
        } finally {
            setLoading(false);
        }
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
                            Reset Password
                        </h1>
                        {message && <p className="text-green-500 text-center">{message}</p>}
                        {error && <p className="text-red-500 text-center">{error}</p>}
                    </div>

                    <form
                        onSubmit={handleResetPassword}  // Uncomment the submit handler
                        className="mt-8 items-center space-y-5"
                    >
                        <div className="flex flex-col relative">
                            <label
                                className="block mb-2 text-lg inter font-bold"
                                style={{ color: "#3E3F4E" }}
                                htmlFor="newPassword"
                            >
                                New Password
                            </label>
                            <input
                                className="w-full px-3 py-2 text-sm inter placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                                type={showPassword ? "text" : "password"}
                                id="newPassword"
                                placeholder="******"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                            <div
                                type="button"
                                className="absolute inset-y-0 right-3 flex items-center text-sm leading-5 cursor-pointer top-9"
                                onClick={handleTogglePassword}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}{" "}
                                {/* Toggle eye icon */}
                            </div>
                        </div>
                        {/* <div className="flex flex-col">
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
                        </div> */}

                        <button
                            type="submit"
                            className="w-64 md:w-72 py-3 text-white bg-black rounded-full focus:outline-none inter font-semibold hover:bg-gray-800"
                            disabled={loading}
                        >
                            {loading ? "Updating Password..." : "Update Password"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default ResetPassword;
