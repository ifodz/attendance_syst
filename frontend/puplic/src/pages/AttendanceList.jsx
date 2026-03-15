import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function AttendanceList() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res = await axios.get('http://localhost:3000/api/attendance/');
      setAttendance(res.data);
    } catch (err) {
      toast.error('خطأ في جلب البيانات');
    }
  };

  return (
    <div className="container mt-5">
      <h2>قائمة الحضور</h2>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th>الموظف</th>
              <th>التاريخ</th>
              <th>وقت الحضور</th>
              <th>وقت الانصراف</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((a) => (
              <tr key={a.id}>
                <td>{a.full_name}</td>
                <td>{a.date}</td>
                <td>{a.check_in || '--'}</td>
                <td>{a.check_out || '--'}</td>
                <td>
                  <span className={`badge ${a.status === 'حاضر' ? 'bg-success' : 'bg-danger'}`}>
                    {a.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendanceList;