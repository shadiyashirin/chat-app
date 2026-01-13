import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

function TestFirebase() {
const testFirestore = async () => {
    try {
        await addDoc(collection(db, "test"), {
            message: "Firebase connected successfully!",
            createdAt: serverTimestamp(),
        });
        alert("Firestore write SUCCESS ✅");
        } catch (error) {
        console.error(error);
        alert("Firestore write FAILED ❌");
        }
    };

    return (
        <div
        style={{
            padding: "20px",
            backgroundColor: "#ffffff",
            color: "#000000",
            minHeight: "100vh",
        }}
        >
        <h1>Firebase Test Screen</h1>
        <button onClick={testFirestore}>
            Test Firestore Connection
        </button>
        </div>
    );
    }

    export default TestFirebase;
