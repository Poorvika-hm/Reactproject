import { useState } from "react";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);

    function sendOtp() {
        if (email === "") {
            alert("Please enter your email!");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email!");
            return;
        }

        const newOtp = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        setGeneratedOtp(newOtp);
        setOtpSent(true);
    }

    function verifyOtp(e) {
        e.preventDefault();

        if (otp === generatedOtp) {
            onLogin();
        } else {
            alert("Invalid OTP!");
        }
    }

    return (
        <div className="login-page">

            <div className="login-box">

                <div className="login-icon">
                    🛒
                </div>

                <h1>Welcome</h1>

                <p>
                    Login using your email
                </p>

                {!otpSent ? (

                    <>
                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />

                        <button
                            className="login-button"
                            onClick={sendOtp}
                        >
                            Send OTP
                        </button>
                    </>

                ) : (

                    <form onSubmit={verifyOtp}>

                        <div className="otp-display">

                            <p>Your OTP is</p>

                            <h2>{generatedOtp}</h2>

                        </div>

                        <p className="otp-message">
                            OTP generated for <b>{email}</b>
                        </p>

                        <label>Enter OTP</label>

                        <input
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            maxLength="6"
                            onChange={(e) =>
                                setOtp(
                                    e.target.value.replace(/\D/g, "")
                                )
                            }
                        />

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Verify OTP
                        </button>

                        <button
                            type="button"
                            className="change-number"
                            onClick={() => {
                                setOtpSent(false);
                                setOtp("");
                                setGeneratedOtp("");
                            }}
                        >
                            Change Email
                        </button>

                    </form>

                )}

                <p className="terms">
                    By continuing, you agree to our
                    Terms & Conditions.
                </p>

            </div>

        </div>
    );
}

export default Login;