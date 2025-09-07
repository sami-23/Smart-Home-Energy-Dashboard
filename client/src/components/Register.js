import React, { useState } from 'react';
import axios from 'axios';

function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const register = async () => {
    try {
      await axios.post('/api/users/register', form);
      alert('User registered successfully');
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div>
      <h1>Register</h1>
      <input name="name" placeholder="Name" onChange={onChange} />
      <input name="email" placeholder="Email" onChange={onChange} />
      <input name="password" type="password" placeholder="Password" onChange={onChange} />
      <button onClick={register}>Register</button>
    </div>
  );
}

export default Register;