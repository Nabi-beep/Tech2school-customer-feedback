// src/feedbackService.js
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function submitFeedbackToFirebase(data) {
  try {
    const docRef = await addDoc(collection(db, "tech2school_feedbacks"), {
      ...data,
      createdAt: serverTimestamp(),
    });
    console.log("✅ Feedback saved with ID:", docRef.id);
    return true;
  } catch (error) {
    console.error("❌ Firestore Error:", error.message);
    return false;
  }
}
