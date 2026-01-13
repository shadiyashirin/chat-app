import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import { auth } from "./firebase";

    function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login successful ✅");
        onLogin();
        } catch (err) {
        console.error(err);
        alert(err.message);
        }
    };

    return (
        <div style={{ padding: 20 }}>
        <h2>Login</h2>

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

        <button onClick={handleLogin}>Login</button>
        </div>
    );
    }

    export default Login;
