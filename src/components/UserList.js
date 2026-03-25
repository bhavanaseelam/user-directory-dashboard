import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);  // ✅ MISSING LINE FIXED
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setUsers(res.data);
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

  return (
    <div style={{ padding: "20px" }}>
      <h2>User Dashboard</h2>

      <input
        type="text"
        placeholder="Search by name or email"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "10px", padding: "5px" }}
      />

      <button onClick={handleSort} style={{ marginBottom: "10px" }}>
  Sort by Name
</button>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {users
            .filter((user) =>
              user.name.toLowerCase().includes(search.toLowerCase()) ||
              user.email.toLowerCase().includes(search.toLowerCase())
            )
            .map((user) => (
              <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)} style={{ cursor: "pointer" }}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;