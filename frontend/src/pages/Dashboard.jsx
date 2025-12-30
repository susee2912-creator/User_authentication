import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/api/profile")
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, []);

  if (!user) return <p className="text-center mt-20">Loading...</p>;

  return (
    <div className="min-h-screen bg-[#CA2E55] flex justify-center items-center">
      <div className="bg-[#FFE0B5] p-8 rounded-xl shadow-lg w-[400px] text-center">
        <h1 className="text-2xl font-bold text-[#462521] mb-4">
          Welcome {user.name}
        </h1>
        <p className="mb-2">Email: {user.email}</p>
        <p className="mb-4">Role: {user.role}</p>

        {user.role === "ADMIN" && (
          <button
            onClick={() => navigate("/admin")}
            className="bg-[#462521] text-white px-4 py-2 rounded hover:bg-pink-600"
          >
            Go to Admin Panel
          </button>
        )}
      </div>
    </div>
  );
}
