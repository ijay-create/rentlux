import "../styles/auth.css";

const Login = () => {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input type="email" placeholder="Email Address" />
        <input type="password" placeholder="Password" />

        <button>Login</button>

        <p>
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;