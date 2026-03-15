const express = require('express');
const router = express.Router();
const db = require('../models/db');

// جلب قائمة الحضور
router.get("/", (req, res) => {
    const query = `
        SELECT a.*, e.full_name, e.department
        FROM attendance a
        JOIN employees e ON a.employee_id = e.id
        ORDER BY a.date DESC, a.check_in DESC
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// تسجيل حضور بـ QR Code
router.post("/check-in", (req, res) => {
    const { qr_code, check_in = new Date().toISOString().slice(0, 19).replace('T', ' ') } = req.body;
    // البحث عن الموظف باستخدام QR Code
    db.query(
        "SELECT * FROM employees WHERE qr_code = ?",
        [qr_code],
        (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) {
                return res.status(404).json({ message: " الموظف غير موجود" });
            }

            const employee = results[0];
            // التحقق من تسجيل الحضور اليوم
            const today = new Date().toISOString().slice(0, 10);
            db.query(
                "SELECT * FROM attendance WHERE employee_id = ? AND DATE(date) = ?",
                [employee.id, today],
                (err, todayRecords) => {
                    if (err) return res.status(500).json({ error: err.message });
                    if (todayRecords.length > 0) {
                        return res.status(400).json({ message: "تم تسجيل حضورك اليوم بالفعل" });
                    }

                    // تسجيل الحضور
                    db.query(
                        "INSERT INTO attendance (employee_id, date, check_in, status) VALUES (?, ?, ?, 'حاضر')",
                        [employee.id, today, check_in],
                        (err, insertResult) => {
                            if (err) return res.status(500).json({ error: err.message });
                            res.json({
                                message: " تم تسجيل الحضور بنجاح!",
                                employee: employee.full_name,
                                time: check_in
                            });
                        }
                    );
                }
            );
        }
    );
});

module.exports = router;