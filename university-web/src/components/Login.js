import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [creds, setCreds] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // Handle input
  const handleChange = (e) => {
    setCreds({
      ...creds,
      [e.target.name]: e.target.value,
    });
  };

  // Login function
  const handleLogin = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    try {
      const apiUrl = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";
      const res = await axios.post(
        `${apiUrl}/api-token-auth/`,
        creds
      );

      const token = res.data.token;

      // Save token
      localStorage.setItem("userToken", token);

      // Attach token globally
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;

      setMessage("Login successful");
    } catch (err) {
      setMessage("Invalid credentials");
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div style={{ marginBottom: 8 }}>
          <label htmlFor="username">Username</label>
          <br />
          <input
            id="username"
            name="username"
            value={creds.username}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 6 }}
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label htmlFor="password">Password</label>
          <br />
          <input
            id="password"
            name="password"
            type="password"
            value={creds.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 6 }}
          />
        </div>

        <button type="submit">Log in</button>
      </form>

      {message && (
        <p style={{ marginTop: 12 }}>{message}</p>
      )}
    </div>
  );
}

export default Login;