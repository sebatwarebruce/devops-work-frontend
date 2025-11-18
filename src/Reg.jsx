import { useState } from 'react';

export default function RegisterForm() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
    setSuccess('');
  };

  function validate() {
    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError('All fields are required');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('Invalid email format');
      return false;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }
    return true;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password })
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        setError(data.message || 'Registration failed');
      } else {
        setSuccess('Registration successful! You are now logged in.');
        // optionally save token: localStorage.setItem('token', data.token)
        setForm({ name: '', email: '', password: '', confirmPassword: '' });
      }
    } catch (err) {
      setLoading(false);
      setError('Network error');
    }
  };

  return (
    <div className="register-form">
      <h3>Create account</h3>
      <form onSubmit={handleSubmit}>
        <div style={{marginBottom:8}}>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
        </div>
        <div style={{marginBottom:8}}>
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
        </div>
        <div style={{marginBottom:8}}>
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
        </div>
        <div style={{marginBottom:8}}>
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm password" />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      {error && <p style={{color:''}}>{error}</p>}
      {success && <p style={{color:''}}>{success}</p>}
    </div>
  );
}
