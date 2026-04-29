import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    universityId: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    
    // Get existing users or initialize empty array
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (existingUsers.find(user => user.email === formData.email)) {
      alert('User with this email already exists!');
      return;
    }

    // Save new user
    const newUser = { ...formData, id: Date.now() };
    existingUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(existingUsers));
    
    alert('Account created successfully! Please login.');
    navigate('/login');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass" 
        style={{ width: '100%', maxWidth: '450px', padding: '40px' }}
      >
        <h2 style={{ fontSize: '2rem', marginBottom: '10px', textAlign: 'center' }}>Create Account</h2>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '30px' }}>Join the placement network</p>
        
        <form onSubmit={handleSignup}>
          <div style={{ display: 'flex', gap: '15px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>First Name</label>
              <input 
                type="text" 
                name="firstName"
                className="input-field" 
                placeholder="John" 
                required
                onChange={handleChange}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Last Name</label>
              <input 
                type="text" 
                name="lastName"
                className="input-field" 
                placeholder="Doe" 
                required
                onChange={handleChange}
              />
            </div>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>University ID</label>
            <input 
              type="text" 
              name="universityId"
              className="input-field" 
              placeholder="2024CS101" 
              required
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Email Address</label>
            <input 
              type="email" 
              name="email"
              className="input-field" 
              placeholder="john.doe@college.edu" 
              required
              onChange={handleChange}
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600' }}>Password</label>
            <input 
              type="password" 
              name="password"
              className="input-field" 
              placeholder="••••••••" 
              required
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>Create Account</button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '20px', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Login</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
