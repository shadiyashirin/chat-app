import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import Chat from "./Chat";
import { getOrCreateChatRoom } from "./chatService";
import { auth } from "./firebase";
import Login from "./login";
import Signup from "./Signup";
import UserList from "./UserList";


function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [roomId, setRoomId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();;
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }
  if (!user) {

    return (
    <>
      <Signup />
      <hr/>
      <Login/>
    </>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome {user.email}</h1>
      <button onClick={() => signOut(auth)}>Logout</button>
      <hr />

      {!roomId && (
        <UserList
          currentUser={user}
          onSelectUser={async (u) =>{
            const room = await getOrCreateChatRoom(user, u);
            setSelectedUser(u);
            setRoomId(room);
          }}
        />)}
        {roomId && selectedUser && (
          <Chat
            roomId={roomId}
            currentUser={user}
            otherUser={selectedUser}
            onBack={() => {
              setSelectedUser(null);
              setRoomId(null);
            }}
          />
        )
      }
    </div>
  );
}

export default App;