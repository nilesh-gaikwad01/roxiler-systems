import { useAuth } from "../../context/AuthContext";
import AdminPanel from "./AdminPanel";
import UserPanel from "./UserPanel";
import OwnerPanel from "./OwnerPanel";

const Dashboard = () => {
  const { user } = useAuth();

  if (user.role === "ADMIN") return <AdminPanel />;
  if (user.role === "USER") return <UserPanel />;
  if (user.role === "STORE_OWNER") return <OwnerPanel />;

  return <h3>Unauthorized</h3>;
};

export default Dashboard;
