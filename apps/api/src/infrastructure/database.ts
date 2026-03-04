import mysql from "mysql2/promise"

export const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'todo_db',
});

async function seed() {
  const conn = await pool.getConnection();

  await conn.query(`
    CREATE TABLE IF NOT EXISTS todos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      completed BOOLEAN DEFAULT FALSE
    )
  `);

  await conn.query(`
    INSERT INTO todos (title, completed)
    VALUES 
      ('Apprendre TRPC', false),
      ('Implémenter Clean Architecture', false),
      ('Créer le frontend Next.js', true)
  `);

  console.log("✅ Seed terminé !");
}
