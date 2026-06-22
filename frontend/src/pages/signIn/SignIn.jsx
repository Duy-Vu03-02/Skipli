import React, { useState } from 'react';
import "./signIn.css"
import { useNavigate } from "react-router-dom";

const SignIn = ({ onLoginSuccess }) => {
    const [phone, setPhone] = useState('');
    const [accessCode, setAccessCode] = useState('');
    const [isCodeSent, setIsCodeSent] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    const handleSendPhone = async (e) => {
        if (e) e.preventDefault();
        const trimmedPhone = phone.trim();

        if (!trimmedPhone) {
            alert("Please enter your phone number");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:3000/auth/createAccessCode', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: trimmedPhone }),
            });

            const result = await response.json();

            if (response.ok && result.success === true) {
                alert("Code sent successfully!");
                setIsCodeSent(true);
            } else {
                alert(`Error: ${result.message || 'Something went wrong'} (Code: ${result.error_code})`);
            }
        } catch (error) {
            console.error("API Error:", error);
            alert("Cannot connect to backend server.");
        } finally {
            setIsLoading(false);
        }
    };


    const handleVerifyCode = async (e) => {
        e.preventDefault();
        const trimmedCode = accessCode.trim();
        const trimmedPhone = phone.trim();

        if (!trimmedCode) {
            alert("Please enter the verification code");
            return;
        }

        setIsLoading(true);
        try {
            const response = await fetch('http://localhost:3000/auth/validateAccessCode', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    phone: trimmedPhone,
                    accessCode: trimmedCode
                }),
            });

            const result = await response.json();
            console.log(result)

            if (response.ok && result.success === true) {
                alert("Login successful!");

                onLoginSuccess(result.user || result);
            } else {
                alert(`Error: ${result.message || 'Verification failed'} (Code: ${result.error_code})`);
            }
        } catch (error) {
            console.error("API Error:", error);
            alert("Cannot connect to backend server.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        if (isCodeSent) {
            setIsCodeSent(false);
            setAccessCode('');
        } else {
            alert("Back to previous page");
        }
    };

    return (
        <div className="container">
            <div className="login-card">
                <button type="button" className="back-btn" onClick={handleBack}>
                    ← Back
                </button>

                {isCodeSent ? (
                    <>
                        <h1>Email verification</h1>
                        <p className="subtitle">
                            Please enter your code that was sent to your email address
                        </p>

                        <form onSubmit={handleVerifyCode}>
                            <input
                                type="text"
                                placeholder="Enter your code"
                                value={accessCode}
                                onChange={(e) => setAccessCode(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                            <button type="submit" className="next-btn" disabled={isLoading}>
                                {isLoading ? "Verifying..." : "Submit"}
                            </button>
                        </form>

                        <p className="signup-text">
                            Code not received? <a href="#resend" onClick={handleSendPhone}>Send again</a>
                        </p>
                    </>
                ) : (
                    <>
                        <h1>Sign In</h1>
                        <p className="subtitle">
                            Please enter your phone to sign in
                        </p>

                        <form onSubmit={handleSendPhone}>
                            <input
                                type="tel"
                                placeholder="Your Phone Number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                                disabled={isLoading}
                            />
                            <button type="submit" className="next-btn" disabled={isLoading}>
                                {isLoading ? "Sending..." : "Next"}
                            </button>
                        </form>

                        <p className="note">passwordless authentication methods.</p>
                        <p className="signup-text">
                            Don't have an account? <a href="#signup">Sign up</a>
                        </p>
                    </>
                )}
            </div>
        </div>
    );
};

export default SignIn;