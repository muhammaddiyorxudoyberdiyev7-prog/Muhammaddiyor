import { useState } from "react";
import { db } from "../firebase"; // firebase.js da getFirestore(app) ni eksport qilgan bo'lishingiz kerak
import { collection, addDoc } from "firebase/firestore";

function AdminPanel() {
  const [lessonTitle, setLessonTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const addLesson = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "lessons"), {
        title: lessonTitle,
        url: videoUrl,
        createdAt: new Date(),
      });
      alert("Dars muvaffaqiyatli qo'shildi!");
      setLessonTitle("");
      setVideoUrl("");
    } catch (err) {
      alert("Xatolik: " + err.message);
    }
  };

  return (
    <div className="container">
      <h1>🛠 Admin Panel</h1>
      <div className="card">
        <h3>Yangi dars qo'shish</h3>
        <form onSubmit={addLesson}>
          <input 
            value={lessonTitle}
            onChange={(e) => setLessonTitle(e.target.value)} 
            placeholder="Dars nomi" 
            required 
          /><br/>
          <input 
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)} 
            placeholder="Video URL (mp4)" 
            required 
          /><br/>
          <button type="submit">Qo'shish</button>
        </form>
      </div>
    </div>
  );
}

export default AdminPanel;