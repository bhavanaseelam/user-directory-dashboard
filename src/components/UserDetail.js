import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ INSIDE FUNCTION
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      
      {/* ✅ BACK BUTTON (INSIDE RETURN) */}
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "15px",
          padding: "8px 12px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        ← Back
      </button>

      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        User Details
      </h1>

      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)"
        }}
      >
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>
        <p><b>Website:</b> {user.website}</p>
        <p><b>Company:</b> {user.company.name}</p>
        <p><b>Address:</b> {user.address.street}, {user.address.city}</p>
      </div>
    </div>
  );
}

export default UserDetail;