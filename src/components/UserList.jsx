import { useEffect, useState } from "react";
import api from "../api/axiosConfig";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await api.get("/users");
      setUsers(res.data || []);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to fetch users. Please try again.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div style={styles.card}>
        <p style={styles.muted}>Loading users...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div style={styles.card}>
        <p style={{ ...styles.muted, color: "#b00020" }}>{errorMsg}</p>
        <button onClick={fetchUsers} style={styles.button}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.headerRow}>
        <h2 style={styles.title}>User List</h2>
        <button onClick={fetchUsers} style={styles.button}>
          Refresh
        </button>
      </div>

      {users.length === 0 ? (
        <div style={styles.card}>
          <p style={styles.muted}>No users found.</p>
        </div>
      ) : (
        <ul style={styles.list}>
          {users.map((u) => (
            <li key={u.id} style={styles.item}>
              <div style={styles.nameRow}>
                <span style={styles.name}>{u.name}</span>
                <span style={styles.username}>@{u.username}</span>
              </div>

              <div style={styles.meta}>
                <span><b>Email:</b> {u.email}</span>
                <span><b>Phone:</b> {u.phone}</span>
                <span><b>Company:</b> {u?.company?.name || "-"}</span>
                <span><b>City:</b> {u?.address?.city || "-"}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: 900,
    margin: "24px auto",
    padding: 16,
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { margin: 0 },
  list: {
    listStyle: "none",
    padding: 0,
    display: "grid",
    gap: 12,
  },
  item: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    background: "white",
  },
  nameRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  name: { fontWeight: 700 },
  username: { color: "#a7acb5ff", fontSize: 13 },
  meta: { display: "grid", gap: 4, fontSize: 14 },
  card: {
    maxWidth: 900,
    margin: "24px auto",
    padding: 16,
    border: "1px solid #e5e7eb",
    borderRadius: 12,
  },
  muted: { color: "#6b7280" },
  button: {
    padding: "8px 12px",
    borderRadius: 10,
    background: "#1442a5ff",
    color: "white",
    cursor: "pointer",
  },
};
