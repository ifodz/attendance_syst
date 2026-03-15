import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:3000/login', { username, password });
      alert(res.data.message);
      if (res.data.role === 'admin') {
        window.location.href = '/dashboard';
      } else {
        window.location.href = '/attendance';
      }
    } catch {
      alert('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="container mt-5">
      <h2>تسجيل الدخول</h2>
      <input type="text" placeholder="اسم المستخدم" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="كلمة المرور" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>دخول</button>
    </div>
  );
}

export default Login;