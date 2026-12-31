import mysql from "mysql2";
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "abes",
  connectionLimit: 10,
  port: 3306,
  waitForConnections: true,
});

export default db.promise();
