const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { v4: uuidv4 } = require('uuid'); // npm install uuid

// إضافة موظف مع QR Code تلقائي
router.post("/add-employee", async (req, res) => {
    const { full_name, email, department, job_title } = req.body;

    // إصلاح الشرط
    if (!full_name || !email || !department || !job_title) {
        return res.status(400).json({ message: "البيانات غير مكتملة" });
    }

    try {
        const qr_code = `EMP${uuidv4().slice(0, 8).toUpperCase()}`;
        await db.execute(
            "INSERT INTO employees (full_name, email, department, job_title, qr_code) VALUES (?, ?, ?, ?, ?)",
            [full_name, email, department, job_title, qr_code]
        );
        res.status(201).json({
            message: "تم إضافة الموظف بنجاح",
            qr_code: qr_code
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "خطأ أثناء إضافة الموظف" });
    }
});

router.get("/", async (req, res) => {
    try {
        const [results] = await db.execute("SELECT * FROM employees ORDER BY created_at DESC");
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;