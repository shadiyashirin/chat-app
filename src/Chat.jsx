    import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "./firebase";

    function Chat({ roomId, currentUser, otherUser, onBack }) {
    const [messages, setMessages] = useState([]);
    const [text, setText] = useState("");

    useEffect(() => {
        const q = query(
        collection(db, "chatRooms", roomId, "messages"),
        orderBy("createdAt")
        );

        const unsub = onSnapshot(q, (snapshot) => {
        setMessages(snapshot.docs.map((d) => d.data()));
        });

        return () => unsub();
    }, [roomId]);

    const sendMessage = async () => {
        if (!text.trim()) return;

        await addDoc(collection(db, "chatRooms", roomId, "messages"), {
        text,
        sender: currentUser.uid,
        createdAt: serverTimestamp(),
        });

        setText("");
    };

    return (
        <div style={{ padding: 20 }}>
        <button onClick={onBack}>← Back</button>
        <h3>Chat with {otherUser.email}</h3>

        <div style={{ minHeight: 200, border: "1px solid #ccc", padding: 10 }}>
            {messages.map((msg, i) => (
            <div key={i}>
                <b>{msg.sender === currentUser.uid ? "Me" : "Them"}:</b> {msg.text}
            </div>
            ))}
        </div>

        <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type message"
        />
        <button onClick={sendMessage}>Send</button>
        </div>
    );
    }

    export default Chat;
