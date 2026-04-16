"use client";

import { useState } from "react";
import axios from "axios";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  // ✅ Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =========================
  // ✅ SIGNUP
  // =========================
  const handleSignup = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post("http://localhost:8000/signup", form);

      setMessage("Signup successful ✅ Please login now");

      // clear form
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        password: ""
      });

      // switch to login
      setIsLogin(true);

    } catch (err) {
      const error = err.response?.data?.detail;

      // 👉 user already exists
      if (
        error === "User already exists" ||
        error?.[0]?.msg?.includes("already")
      ) {
        setMessage("User already registered ⚠️ Please login");
        setIsLogin(true);
        return;
      }

      setMessage(
        typeof error === "string"
          ? error
          : error?.[0]?.msg || "Signup failed ❌"
      );
    }
  };

  // =========================
  // ✅ LOGIN
  // =========================
  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:8000/login", {
        email: form.email,
        password: form.password
      });

      setMessage("Login successful ✅");

      console.log("LOGIN RESPONSE:", res.data);

      // redirect
      window.location.href = "/dashboard";

    } catch (err) {
      setMessage(
        err.response?.data?.detail || "Invalid email or password ❌"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* TITLE */}
        <h1 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Signup"}
        </h1>

        {/* FORM */}
        <form
          onSubmit={isLogin ? handleLogin : handleSignup}
          className="space-y-4"
        >

          {/* SIGNUP FIELDS */}
          {!isLogin && (
            <>
              <input
                name="firstName"
                value={form.firstName}
                placeholder="First Name"
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />

              <input
                name="lastName"
                value={form.lastName}
                placeholder="Last Name"
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />

              <input
                name="phone"
                value={form.phone}
                placeholder="Phone"
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </>
          )}

          {/* COMMON FIELDS */}
          <input
            name="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          <input
            type="password"
            name="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        {/* MESSAGE */}
        {message && (
          <p className="text-center mt-4 text-sm text-gray-600">
            {message}
          </p>
        )}

        {/* TOGGLE */}
        <p className="text-center mt-4 text-sm">
          {isLogin ? "New user?" : "Already registered?"}{" "}
          <button
            className="text-blue-600 font-semibold"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}
          >
            {isLogin ? "Signup" : "Login"}
          </button>
        </p>

      </div>
    </div>
  );
}
