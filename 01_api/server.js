const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
// โค้ดนี้ใช้ไฟล์ .env.local ในการตั้งค่า DB หากคุณไม่มีไฟล์นี้ โปรแกรมจะใช้ค่า default
require('dotenv').config({ path: '.env.local' }); 

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ตั้งค่าการเชื่อมต่อฐานข้อมูล
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'dit312_6706415', 
  port: Number(process.env.DB_PORT || 3306),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Route สำหรับตรวจสอบสถานะ
app.get('/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', db: rows[0].ok === 1 });
  } catch (e) {
    console.error(e);
    res.status(500).json({ status: 'error', message: e.message });
  }
});

// Route สำหรับดึงข้อมูลเค้กทั้งหมด
app.get('/cakes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM cake'); 
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Internal Server Error', message: e.message });
  }
});

// เริ่มต้น Server
const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`API listening on http://localhost:${port}`));