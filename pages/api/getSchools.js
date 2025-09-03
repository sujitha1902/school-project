// pages/api/getSchools.js
import mysql from "mysql2/promise";

async function connectDB() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // update if needed
    database: "schooldb",
  });
  return db;
}

export default async function handler(req, res) {
  try {
    const db = await connectDB();
    const [rows] = await db.execute("SELECT * FROM schools");

    // Fix image path
    const schools = rows.map((school) => ({
      ...school,
      image: school.image
        ? `/schoolImages/${school.image}` // always prepend folder
        : null,
    }));

    res.status(200).json({ success: true, data: schools });
  } catch (err) {
    console.error("❌ DB error:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
}

