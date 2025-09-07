import React, { useState } from 'react';
import axios from 'axios';

function Login({ history }) {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const login = async () => {
    try {
      const res = await axios.post('/api/users/login', form);
      localStorage.setItem('token', res.data.token);
      history.push('/');
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <input name="email" placeholder="Email" onChange={onChange} />
      <input name="password" type="password" placeholder="Password" onChange={onChange} />
      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;