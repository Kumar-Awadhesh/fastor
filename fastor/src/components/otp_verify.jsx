import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const VerifyOpt = ({ phoneNumber = "+91 12345 67890" }) => {
    const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [secondsLeft, setSecondsLeft] = useState(30);

    const navigate = useNavigate();

    useEffect(() => {
        if (secondsLeft <= 0) return;

        const timer = setInterval(() => {
            setSecondsLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [secondsLeft]);

    const handleKeyPress = (num) => {
        if (activeIndex > 5) return;

        const updated = [...otpDigits];
        updated[activeIndex] = num;
        setOtpDigits(updated);

        if (activeIndex < 5) {
            setActiveIndex(activeIndex + 1);
        }
    };

    const handleBackspace = () => {
        const updated = [...otpDigits];

        if (updated[activeIndex]) {
            updated[activeIndex] = "";
            setOtpDigits(updated);
        } else if (activeIndex > 0) {
            const prevIndex = activeIndex - 1;
            updated[prevIndex] = "";
            setOtpDigits(updated);
            setActiveIndex(prevIndex);
        }
    };

    const handleResend = () => {
        if (secondsLeft > 0) return;
        setOtpDigits(["", "", "", "", "", ""]);
        setActiveIndex(0);
        setSecondsLeft(30);
    };

    const handleContinue = (e) => {
        e.preventDefault();
        const code = otpDigits.join("");
        if (code.length === 6) {
            alert(`Verifying code: ${code}`);
            navigate("/foods")
        } else {
            alert("Please enter all 6 digits");
        }
    };

    const formattedTimer = `00:${String(secondsLeft).padStart(2, "0")}`;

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

    const renderOtpBox = (index) => {
        const isActive = activeIndex === index;
        const digit = otpDigits[index];

        return (
            <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`otp-box ${isActive ? "otp-box-active" : ""}`}
                aria-label={`Digit ${index + 1}`}
            >
                {digit ? (
                    <span className="otp-digit">{digit}</span>
                ) : isActive ? (
                    <span className="otp-cursor"></span>
                ) : null}
            </button>
        );
    };

    return (
        <main className="otp-wrapper">
            <div className="mobile-container">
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

                    <h1 className="otp-title">6-digit code</h1>

                    <p className="otp-subtitle">
                        Please enter the code we&apos;ve sent to
                    </p>
                    <p className="otp-phone">{phoneNumber}</p>

                    {/* 6 OTP Boxes with Center Dash */}
                    <div className="otp-boxes-row">
                        <div className="otp-group">
                            {renderOtpBox(0)}
                            {renderOtpBox(1)}
                            {renderOtpBox(2)}
                        </div>

                        <span className="otp-dash">-</span>

                        <div className="otp-group">
                            {renderOtpBox(3)}
                            {renderOtpBox(4)}
                            {renderOtpBox(5)}
                        </div>
                    </div>

                    {/* Resend Timer */}
                    <p className="resend-row">
                        <span>I didn&apos;t receive a code </span>
                        {secondsLeft > 0 ? (
                            <span className="resend-timer">({formattedTimer})</span>
                        ) : (
                            <button
                                type="button"
                                onClick={handleResend}
                                className="resend-link"
                            >
                                Resend
                            </button>
                        )}
                    </p>

                    <div className="spacer"></div>

                    {/* Continue Button */}
                    <div className="cta-section">
                        <button
                            onClick={handleContinue}
                            type="button"
                            className="continue-btn"
                        >
                            Continue
                        </button>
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
    );
}

export default VerifyOpt;