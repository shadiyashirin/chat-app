import { collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase";

    function UserList({ currentUser, onSelectUser }) {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const unsub = onSnapshot(collection(db, "users"), (snapshot) => {
        const usersData = snapshot.docs
            .map((doc) => ({ id: doc.id, ...doc.data() }))
            .filter((u) => u.id !== currentUser.uid);

        setUsers(usersData);
        });

        return () => unsub();
    }, [currentUser.uid]);

    return (
        <div style={{ padding: 20 }}>
        <h3>Users</h3>

        {users.length === 0 && <p>No users found</p>}

        {users.map((user) => (
            <div
            key={user.id}
            onClick={() => onSelectUser(user)}
            style={{
                padding: 10,
                borderBottom: "1px solid #ccc",
                cursor: "pointer",
            }}
            >
            {user.email}
            </div>
        ))}
        </div>
    );
    }

    export default UserList;
