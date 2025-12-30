import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.accessToken);
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#CA2E55]">
      <form
        onSubmit={handleLogin}
        className="bg-[#FFE0B5] p-8 rounded-xl shadow-lg w-[350px]"
      >
        <h1 className="text-2xl font-bold text-center text-[#462521] mb-2">
          User Authentication System
        </h1>
        <h2 className="text-center text-gray-600 mb-6">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-pink-400"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-[#462521] text-white py-3 rounded hover:bg-pink-600 transition">
          Login
        </button>

        <p className="text-center mt-4 text-sm">
          No account?{" "}
          <Link to="/signup" className="text-[#462521] font-semibold hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
