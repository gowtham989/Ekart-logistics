import React, { useState } from 'react';
import api from '../api/axiosConfig'; // your axios instance

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password
      });
      setSuccess(res.data.message);
      setForm({ name: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Register</h2>
              <form onSubmit={handleSubmit}>
                {['name', 'email', 'password', 'confirmPassword'].map((field) => (
                  <div className="mb-3" key={field}>
                    <label htmlFor={field} className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                    <input
                      id={field}
                      type={field.includes('password') ? 'password' : 'text'}
                      name={field}
                      value={form[field]}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>
                ))}
                {error && <div className="alert alert-danger mb-3 text-center">{error}</div>}
                {success && <div className="alert alert-success mb-3 text-center">{success}</div>}
                <button type="submit" className="btn btn-primary w-100 fw-bold">Register</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
