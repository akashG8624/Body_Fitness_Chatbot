import React, { useState } from "react";
import API from "../api";
import "../styles/auth.css";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    password2: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("register/", {
        username: form.username,
        email: form.email,
        password: form.password,
        password2: form.password2
      });

      console.log(res.data);

      // Save JWT tokens if returned
      if (res.data.access && res.data.refresh) {
        localStorage.setItem("access", res.data.access);
        localStorage.setItem("refresh", res.data.refresh);
      }

      // Redirect to home page after successful registration
      window.location.href = "/home";

    } catch (err) {
      console.log(err.response?.data || err);
      alert(err.response?.data?.username?.[0] || "Registration failed");
    }
  };

  return (
    <div className="container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password2"
          placeholder="Confirm Password"
          value={form.password2}
          onChange={handleChange}
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;