import React, { useState } from "react";
import { signup } from "../api";  

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

//handel change controller
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 //handel submit controller
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(form);
      alert("Signup successful!");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
      />
      <input
        type="email"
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
      <button type="submit">Signup</button>
    </form>
  );
}
