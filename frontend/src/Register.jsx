import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) {
      setError(await res.text()); // Shows "Email already registered"
      return;
    }

    // Keep the user so Add Listing knows who is posting
    localStorage.setItem("user", JSON.stringify(await res.json()));
    navigate("/add-listing");
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Sign up</h2>
        <p className="sub">Create an account to post your listings</p>

        <label>Name</label>
        <input name="name" onChange={handleChange} required />

        <label>Email address</label>
        <input name="email" type="email" onChange={handleChange} required />

        <label>Password</label>
        <input name="password" type="password" onChange={handleChange} required />

        <button type="submit">Sign up</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}