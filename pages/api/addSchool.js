import mysql from "mysql2/promise";
import formidable from "formidable";
import fs from "fs";
import path from "path";

// Disable Next.js body parsing
export const config = {
  api: {
    bodyParser: false,
  },
};

// Connect to MySQL
async function connectDB() {
  const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // change if you set a MySQL password
    database: "schooldb",
  });
  return db;
}

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      const uploadDir = path.join(process.cwd(), "public", "schoolImages");

      // Ensure folder exists
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const form = formidable({
        uploadDir,
        keepExtensions: true,
        multiples: false,
      });

      form.parse(req, async (err, fields, files) => {
        if (err) {
          console.error("❌ Form parse error:", err);
          return res.status(500).json({ success: false, message: "Form parse error" });
        }

        const { name, address, city, state, contact, email_id } = fields;

        let image = null;
        if (files.image) {
          // Get only the filename
          image = path.basename(files.image[0].filepath);
        }
const db = await connectDB();

await db.execute(
  "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
  [name, address, city, state, contact, email_id, image]
);


        res.status(200).json({ success: true, message: "School added successfully" });
      });
    } catch (error) {
      console.error("❌ Server error:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  } else {
    res.status(405).json({ success: false, message: "Method Not Allowed" });
  }
}

