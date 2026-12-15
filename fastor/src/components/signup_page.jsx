import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const SignUp = () => {
    const [phoneNumber, setPhoneNumber] = useState("");
    const navigate = useNavigate();

    const handleKeyPress = (num) => {
        if (phoneNumber.length < 10) {
            setPhoneNumber((prev) => prev + num);
        }
    };

    const handleBackspace = () => {
        setPhoneNumber((prev) => prev.slice(0, -1));
    };

    const handleGetOTP = (e) => {
        e.preventDefault();
        if (phoneNumber.length === 10) {
            alert(`Sending OTP to +91 ${phoneNumber}`);
            navigate("/otp_verify")
        } else {
            alert("Please enter a valid 10-digit mobile number");
        }
    };

    const keypadKeys = [
        { num: "1", letters: "" },
        { num: "2", letters: "A B C" },
        { num: "3", letters: "D E F" },
        { num: "4", letters: "G H I" },
        { num: "5", letters: "J K L" },
        { num: "6", letters: "M N O" },
        { num: "7", letters: "P Q R S" },
        { num: "8", letters: "T U V" },
        { num: "9", letters: "W X Y Z" },
    ];


    return (
        <>
            <main className="signup-wrapper">
                <div className="mobile-container">
                    {/* Upper Content Area */}
                    <div className="content-area">
                        <button
                            type="button"
                            className="back-btn"
                            aria-label="Go back"
                            onClick={() => alert("Go back clicked")}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="2.5"
                                stroke="currentColor"
                                className="back-icon"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                                />
                            </svg>
                        </button>

                        <h1 className="signup-title">Sign Up to Fastor</h1>

                        <p className="signup-subtitle">
                            Let us know your mobile number and we will send you an OTP for
                            verification.
                        </p>

                        <div className="input-section">
                            <div className="phone-input-box">
                                <span className="country-code">+91</span>
                                <span className="input-divider"></span>

                                <div className="phone-display">
                                    {phoneNumber ? (
                                        <span className="phone-value">{phoneNumber}</span>
                                    ) : (
                                        <span className="phone-placeholder">- 00000</span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="spacer"></div>

                        <div className="cta-section">
                            <button
                                onClick={handleGetOTP}
                                type="button"
                                className="otp-btn"
                            >
                                Get OTP
                            </button>
                            <p className="terms-text">
                                By clicking, I accept the{" "}
                                <span className="terms-link">Terms & Conditions</span> and{" "}
                                <span className="terms-link">Privacy Policy</span>
                            </p>
                        </div>
                    </div>

                    {/* Custom On-Screen Keypad Footer */}
                    <div className="keypad-footer">
                        <div className="keypad-grid">
                            {keypadKeys.map((key) => (
                                <button
                                    key={key.num}
                                    type="button"
                                    onClick={() => handleKeyPress(key.num)}
                                    className="keypad-btn"
                                >
                                    <span className="keypad-num">{key.num}</span>
                                    <span className="keypad-letters">{key.letters}</span>
                                </button>
                            ))}

                            <div className="keypad-empty"></div>

                            <button
                                type="button"
                                onClick={() => handleKeyPress("0")}
                                className="keypad-btn"
                            >
                                <span className="keypad-num">0</span>
                            </button>

                            <button
                                type="button"
                                onClick={handleBackspace}
                                className="backspace-btn"
                                aria-label="Backspace"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="2"
                                    stroke="currentColor"
                                    className="backspace-icon"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 9.75L14.25 12m0 0l2.25 2.25M14.25 12l2.25-2.25M14.25 12L12 14.25m-2.58 4.92l-6.375-6.375a1.125 1.125 0 010-1.59L9.42 4.83c.211-.211.498-.33.796-.33H19.5a2.25 2.25 0 012.25 2.25v10.5a2.25 2.25 0 01-2.25 2.25h-9.284c-.298 0-.585-.119-.796-.33z"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

        </>
    )
}

export default SignUp;