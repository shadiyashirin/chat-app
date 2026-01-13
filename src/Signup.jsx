import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { useState } from "react";
import { auth, db } from "./firebase";

    function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async () => {
        try {
        const userCred = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await setDoc(doc(db, "users", userCred.user.uid), {
            email: userCred.user.email,
            createdAt: serverTimestamp(),
        });

        alert("Signup successful ✅");
        } catch (err) {
        console.error(err);
        alert(err.message);
        }
    };

    return (
        <div style={{ padding: 20 }}>
        <h2>Signup</h2>

        <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleSignup}>Signup</button>
        </div>
    );
    }

    export default Signup;
