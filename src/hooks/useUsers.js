import { useEffect, useState } from "react";
import axios from "axios";
import socket from "../services/socket";

export default function useUsers() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    axios
      .get("https://chatify-backend-production-fdfa.up.railway.app/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchUsers();

    socket.on("user_status_change", () => {
      fetchUsers();
    });

    return () => {
      socket.off("user_status_change");
    };
  }, []);

  return {
    users,
    setUsers,
    fetchUsers,
  };
}