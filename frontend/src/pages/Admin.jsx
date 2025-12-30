import { useEffect, useState } from "react";
import api from "../api";

export default function Admin() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await api.get("/api/admin/users");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const toggleBlock = async (id) => {
    await api.put(`/api/admin/block/${id}`);
    loadUsers();
  };

  const deleteUser = async (id) => {
    await api.delete(`/api/admin/user/${id}`);
    loadUsers();
  };

  return (
    <div className="min-h-screen bg-[#CA2E55] p-10">
      <h1 className="text-2xl font-bold text-center text-[#FFE0B5] mb-6">
        Admin Panel
      </h1>

      <div className="max-w-3xl mx-auto bg-[#FFE0B5] shadow rounded p-4">
        {users.map((u) => (
          <div
            key={u._id}
            className="flex justify-between items-center border-b py-2"
          >
            <div>
              <p className="font-semibold text-[#462521]">{u.name}</p>
              <p className="text-sm text-gray-700">{u.email}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => toggleBlock(u._id)}
                className={`px-3 py-1 rounded text-white ${
                  u.isActive ? "bg-yellow-500" : "bg-green-600"
                }`}
              >
                {u.isActive ? "Block" : "Unblock"}
              </button>

              <button
                onClick={() => deleteUser(u._id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
