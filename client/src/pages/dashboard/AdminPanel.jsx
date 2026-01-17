import { useEffect, useState } from "react";
import API from "../../api/axios";

const AdminPanel = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  const [userForm, setUserForm] = useState({
    name: "", email: "", address: "", password: "", role: "USER"
  });

  const [storeForm, setStoreForm] = useState({
    name: "", email: "", address: "", ownerId: ""
  });

  // Fetch dashboard data
  useEffect(() => {
    fetchStats();
    fetchUsers();
    fetchStores();
  }, []);

  const fetchStats = async () => {
    const res = await API.get("/admin/dashboard");
    setStats(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get("/admin/users");
    setUsers(res.data);
  };

  const fetchStores = async () => {
    const res = await API.get("/admin/stores");
    setStores(res.data);
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    await API.post("/admin/users", userForm);
    alert("User added");
    fetchUsers();
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    await API.post("/admin/stores", storeForm);
    alert("Store added");
    fetchStores();
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {/* Stats */}
      <div>
        <p>Total Users: {stats.totalUsers}</p>
        <p>Total Stores: {stats.totalStores}</p>
        <p>Total Ratings: {stats.totalRatings}</p>
      </div>

      {/* Add User */}
      <h3>Add User</h3>
      <form onSubmit={handleAddUser}>
        <input placeholder="Name" onChange={(e) => setUserForm({ ...userForm, name: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} />
        <input placeholder="Address" onChange={(e) => setUserForm({ ...userForm, address: e.target.value })} />
        <input type="password" placeholder="Password" onChange={(e) => setUserForm({ ...userForm, password: e.target.value })} />
        <select onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}>
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
          <option value="STORE_OWNER">Store Owner</option>
        </select>
        <button type="submit">Add User</button>
      </form>

      {/* Add Store */}
      <h3>Add Store</h3>
      <form onSubmit={handleAddStore}>
        <input placeholder="Store Name" onChange={(e) => setStoreForm({ ...storeForm, name: e.target.value })} />
        <input placeholder="Email" onChange={(e) => setStoreForm({ ...storeForm, email: e.target.value })} />
        <input placeholder="Address" onChange={(e) => setStoreForm({ ...storeForm, address: e.target.value })} />
        <input placeholder="Owner ID" onChange={(e) => setStoreForm({ ...storeForm, ownerId: e.target.value })} />
        <button type="submit">Add Store</button>
      </form>

      {/* Users Table */}
      <h3>Users</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Address</th><th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.address}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Stores Table */}
      <h3>Stores</h3>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Address</th><th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {stores.map(s => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.address}</td>
              <td>{s.rating || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;
``