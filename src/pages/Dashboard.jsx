import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import UserTable from "../components/UserTable";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;

    const aVal =
        sortConfig.key === "company"
            ? a.company.name.toLowerCase()
            : a.name.toLowerCase();
    const bVal =
        sortConfig.key === "company"
            ? b.company.name.toLowerCase()
            : b.name.toLowerCase();

    if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
    return 0;
  });

  return (
    <div>
      <h1>User Dashboard</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <UserTable
        users={sortedUsers}
        setSortConfig={setSortConfig}
        sortConfig={sortConfig}
      />
    </div>
  );
};

export default Dashboard;