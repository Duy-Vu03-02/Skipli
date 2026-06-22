import React, { useState } from 'react';
import './signUp.css';

const SignUp = () => {
    const [phone, setPhone] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedPhone = phone.trim();

        if (!trimmedPhone) {
            alert("Please enter your phone number");
            return;
        }

        alert(`Phone Number: ${trimmedPhone}`);
    };

    const handleBack = () => {
        alert("Back button clicked");
    };

    return (
        <div className="container">
            <div className="login-card">
                <button type="button" className="back-btn" onClick={handleBack}>
                    ← Back
                </button>

                <h1>Sign Up</h1>

                <p className="subtitle">
                    Please enter your phone to sign up
                </p>

                <form id="loginForm" onSubmit={handleSubmit}>
                    <input
                        type="tel"
                        id="phone"
                        placeholder="Your Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                    />

                    <button type="submit" className="next-btn">
                        Next
                    </button>
                </form>

                <p className="note">
                    passwordless authentication methods.
                </p>

                <p className="signup-text">
                    Don't have an account? <a href="#signup">Sign up</a>
                </p>
            </div>
        </div>
    );
};

export default SignUp;