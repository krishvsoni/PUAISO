import { post } from "../utils/API";
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Otp = () => {
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [verify, setVerify] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [isRedirecting, setIsRedirecting] = useState(false); // State for redirecting message

  const {
    email,
    firstName,
    lastName,
    enrollment,
    whatsappNumber,
    institute,
    department,
    password,
  } = location.state || {};

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && otp[index] === "") {
      if (index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = ""; // Clear the previous box
        setOtp(newOtp);
        e.target.previousSibling?.focus();
      }
    }

    // Check if the last input is filled and Enter is pressed
    if (index === otp.length - 1 && e.key === "Enter") {
      e.preventDefault(); // Prevent default form submission
      handleSubmit(e); // Call handleSubmit
    }
  };

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Auto-focus next input if current is filled
    if (element.value && index < otp.length - 1) {
      element.nextSibling?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");

    try {
      const response = await post("/api/auth/verify-otp", {
        email,
        otp: enteredOtp,
        firstName,
        lastName,
        enrollment,
        whatsappNumber,
        institute,
        department,
        password,
      });

      if (response.status === 200) {
        setVerify(true); // Show Verified message
        setError(null);

        setIsRedirecting(true);

        // After showing the "Verified" div for 2 seconds, navigate to login
        setTimeout(() => {
          navigate("/login"); // Navigate to login after showing "Verified"
        }, 2000); // 2 seconds delay
      } else {
        setError(response.data.error);
      }
    } catch (error) {
      console.log(error);
      setError("An error occurred while verifying the OTP. Please try again.");
    }
  };

  const handleResendOtp = async () => {
    try {
      const response = await post("/api/auth/send-otp", { email });

      if (response.data.message) {
        setSuccess(true);
        setError(null);
        alert(response.data.message);
      } else {
        setError("Failed to resend OTP. Please try again.");
      }
    } catch (error) {
      console.log(error);
      setError("An error occurred while resending the OTP. Please try again.");
    }
  };

  const OtpsectionRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the section is visible
    );
    const OtpsectionElement = OtpsectionRef.current;
    if (OtpsectionElement) {
      observer.observe(OtpsectionElement);
    }
    return () => {
      if (OtpsectionElement) {
        observer.unobserve(OtpsectionElement);
      }
    };
  }, []);

  return (
    <div className=" flex flex-col justify-center h-screen bg-gradient-to-br from-skin via-lightPink via-lightBlue via-purpleG to-seaGreen">
      <div className="absolute top-9 left-9 flex ">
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

      <div
        ref={OtpsectionRef}
        className="popup flex flex-col items-center justify-center space-y-8"
      >
        <div className="text-center">
          <h1
            className="text-5xl md:text-8xl font-bold outfit"
            style={{ color: "#3E3F4E" }}
          >
            VERIFICATION
          </h1>
          <p className="outfit mt-2" style={{ color: "#29292B" }}>
            Please Enter 4-Digit OTP sent to {email}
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
                maxLength="1"
                key={index}
                value={data}
                inputMode="numeric" // Mobile-friendly numpad
                pattern="[0-9]*" // Allow only numbers
                onChange={(e) => handleChange(e.target, index)}
                onFocus={(e) => e.target.select()}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
          {success && (
            <p className="mt-4 text-sm text-green-600">
              OTP resent successfully.
            </p>
          )}

          <div
            className="flex justify-end w-full px-8 text-sm inter opacity-45"
            style={{ color: "#29292B" }}
          >
            <button
              href="/otp"
              onClick={handleResendOtp}
              className="hover:text-blue-800 underline"
            >
              Resend
            </button>
          </div>

          <button
            className="w-full px-4 py-2 bg-white bg-opacity-20 border-white border-2 rounded-full focus:outline-none inter font-semibold"
            style={{ color: "#29292B" }}
            type="submit"
            disabled={isRedirecting} // Disable button while redirecting
          >
            {isRedirecting ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {success && (
          <div className="text-center flex items-center justify-end mt-12">
            <p
              className="text-2xl font-extrabold roboto-flex"
              style={{ color: "#29292B" }}
            >
              Verified
            </p>
            <img
              src="/verified.png"
              alt="Verified Icon"
              className="inline-block ml-2 w-10 h-10"
            />
          </div>
        )}
        <style>
          {`
              .popup {
  opacity: 0;
  transform: scale(0.5); /* Start smaller */
  transition: opacity 1s ease-out, transform 1s ease-out; /* Animation duration */
}

/* When the element is in view */
.popup.show {
  opacity: 1;
  transform: scale(1); /* Scale to full size */
}
            `}
        </style>
      </div>
    </div>
  );
};

export default Otp;
