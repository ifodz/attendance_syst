import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    try {
      const res = await axios.post('http://localhost:3000/register', { username, password, role: 'employee' });
      alert(res.data.message);
    } catch {
      alert('خطأ أثناء التسجيل');
    }
  };

  return (
    <div className="container mt-5">
      <h2>إنشاء حساب جديد</h2>
      <input type="text" placeholder="اسم المستخدم" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="كلمة المرور" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleRegister}>تسجيل</button>
    </div>
  );
}

export default Register;