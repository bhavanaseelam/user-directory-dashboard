import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);  // ✅ MISSING LINE FIXED
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
  axios.get("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      setUsers(res.data);
      setLoading(false);
    });
}, []);

  const handleSort = () => {
  const sorted = [...users].sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  );

  setUsers(sorted);
  setSortOrder(sortOrder === "asc" ? "desc" : "asc");
};

if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
  <div style={{ padding: "30px", fontFamily: "Arial" }}>
    <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
      User Directory Dashboard
    </h1>

    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px" }}>
      
      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={handleSort}
        style={{
          padding: "8px 12px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Sort by Name
      </button>
    </div>

    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead style={{ backgroundColor: "#007bff", color: "white" }}>
        <tr>
          <th style={{ padding: "10px" }}>Name</th>
          <th style={{ padding: "10px" }}>Email</th>
          <th style={{ padding: "10px" }}>Phone</th>
          <th style={{ padding: "10px" }}>Company</th>
        </tr>
      </thead>

      <tbody>
        {users
  .filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  ).length === 0 ? (
    <tr>
      <td colSpan="4" style={{ padding: "10px", textAlign: "center" }}>
        No users found
      </td>
    </tr>
  ) : (
    users
      .filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
      )
      .map((user) => (
        <tr
          key={user.id}
          onClick={() => navigate(`/user/${user.id}`)}
          style={{
            textAlign: "center",
            cursor: "pointer",
            borderBottom: "1px solid #ddd"
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#f1f1f1")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "white")}
        >
          <td style={{ padding: "10px" }}>{user.name}</td>
          <td style={{ padding: "10px" }}>{user.email}</td>
          <td style={{ padding: "10px" }}>{user.phone}</td>
          <td style={{ padding: "10px" }}>{user.company.name}</td>
        </tr>
      ))
  )}
      </tbody>
    </table>
  </div>
);
}

export default UserList;