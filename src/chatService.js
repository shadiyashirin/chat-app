import { addDoc, collection, getDocs, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "./firebase";

export async function getOrCreateChatRoom(userA, userB) {
  const members = [userA.uid, userB.id].sort();
  const uniqueKey = members.join("_");

  const q = query(
    collection(db, "chatRooms"),
    where("uniqueKey", "==", uniqueKey)
  );

  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    return snapshot.docs[0].id;
  }

  const docRef = await addDoc(collection(db, "chatRooms"), {
    members,
    uniqueKey,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}
