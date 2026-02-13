import { useState } from "react";
import "../styles/auth.css";

const Signup = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    code: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log("User signed up:", formData);

    // Simulate sending verification code
    setStep(2);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    console.log("Verification code:", formData.code);
    alert("Account Verified Successfully!");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        {step === 1 && (
          <>
            <h2>Create an Account</h2>

            <form onSubmit={handleSignup}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={handleChange}
                required
              />

              <button type="submit">Sign Up</button>
            </form>

            <p>
              Already have an account? <a href="/login">Login</a>
            </p>
          </>
        )}

        {step === 2 && (
          <>
            <h2>Verify Your Email</h2>
            <p>Enter the 6-digit code sent to your email</p>

            <form onSubmit={handleVerify}>
              <input
                type="text"
                name="code"
                placeholder="Verification Code"
                onChange={handleChange}
                required
              />

              <button type="submit">Verify</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Signup;