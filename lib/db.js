import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",       // MySQL server
  user: "root",            // MySQL username (default in XAMPP)
  password: "",            // keep empty if no password
  database: "school_db",   // your database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export default pool;
