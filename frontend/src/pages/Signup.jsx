import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        name,
        email,
        password,
      });
      alert("Signup successful");
      navigate("/");
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#CA2E55]">
      <form
        onSubmit={handleSubmit}
        className="bg-[#FFE0B5] p-8 rounded-xl shadow-lg w-[350px]"
      >
        <h1 className="text-2xl font-bold text-center text-[#462521] mb-6">
          Create Account
        </h1>

        <input
          placeholder="Name"
          className="w-full p-3 mb-4 border rounded focus:ring-2 focus:ring-pink-400"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded focus:ring-2 focus:ring-pink-400"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 border rounded focus:ring-2 focus:ring-pink-400"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="w-full bg-[#462521] text-white py-3 rounded hover:bg-pink-600">
          Signup
        </button>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-[#462521] font-semibold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
