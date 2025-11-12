import React, { useState } from "react";
import { login } from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  //handel change controller
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//handel submmit controller
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
       await login(form);
     alert("Login successful!");
    } catch (err) {
      alert(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} >
      <input
        type="text"
        name="email"       
        placeholder="Email"
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"     
        placeholder="Password"
        onChange={handleChange}
      />
      <button type="submit">Login</button>
    </form>
  );
}
