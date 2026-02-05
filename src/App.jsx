import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { getUsers, createUser, updateUser, deleteUser } from "./services/userApi";
import "./styles.css";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (user) => {
    if (user.id) {
      await updateUser(user.id, user);
    } else {
      await createUser(user);
    }
    setSelectedUser(null);
    fetchUsers();
  };

  return (
    <div className="container">
      <UserForm onSubmit={handleSubmit} selectedUser={selectedUser} />
      <UserList
        users={users}
        onEdit={setSelectedUser}
        onDelete={async (id) => {
          await deleteUser(id);
          fetchUsers();
        }}
      />
    </div>
  );
}

export default App;
