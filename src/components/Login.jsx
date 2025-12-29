import React, { useState } from 'react';

const Login = ({ onLogin, onBack }) => {
  const [isLoginView, setIsLoginView] = useState(true); // টগল করার জন্য স্টেট (Login vs Signup)
  
  // ফর্ম ডাটা স্টেট
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ডাটাবেস (Local Storage) থেকে ইউজার লিস্ট আনা
    const storedUsers = JSON.parse(localStorage.getItem('users')) || [];

    if (isLoginView) {
      // 🔥 LOGIN LOGIC
      const user = storedUsers.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (user) {
        onLogin(user.email); // সফল লগইন
      } else {
        alert("Invalid email or password! Please try again.");
      }

    } else {
      // 🔥 SIGN UP LOGIC
      // ১. চেক করা ইউজার আগে থেকেই আছে কি না
      const existingUser = storedUsers.find((u) => u.email === formData.email);
      
      if (existingUser) {
        alert("User already exists! Please Login.");
        setIsLoginView(true); // লগইন ভিউতে পাঠাবো
        return;
      }

      // ২. নতুন ইউজার সেভ করা
      const newUser = { name: formData.name, email: formData.email, password: formData.password };
      localStorage.setItem('users', JSON.stringify([...storedUsers, newUser]));
      
      alert("Registration Successful! Please Login now. 🎉");
      setIsLoginView(true); // অটোমেটিক লগইন পেজে নিয়ে যাবে
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <button onClick={onBack} style={styles.closeBtn}>&times;</button>
        
        {/* ডায়নামিক টাইটেল */}
        <h2 style={{ color: '#2E7D32', marginBottom: '10px' }}>
          {isLoginView ? 'Welcome Back! 🌱' : 'Create Account 🚀'}
        </h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          {isLoginView ? 'Login to access your account' : 'Join our agricultural community'}
        </p>

        <form onSubmit={handleSubmit}>
          
          {/* নাম ফিল্ড (শুধুমাত্র সাইন আপ এর সময় দেখাবে) */}
          {!isLoginView && (
            <div style={{ marginBottom: '15px', textAlign: 'left', animation: 'fadeIn 0.5s' }}>
              <label style={styles.label}>Full Name</label>
              <input 
                type="text" 
                name="name"
                placeholder="Ex: Sourov Sikdar" 
                value={formData.name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </div>
          )}

          <div style={{ marginBottom: '15px', textAlign: 'left' }}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="admin@titas.com" 
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <div style={{ marginBottom: '20px', textAlign: 'left' }}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="Enter password" 
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.loginBtn}>
            {isLoginView ? 'LOGIN NOW' : 'REGISTER'}
          </button>
        </form>

        {/* টগল লিংক (Switch Logic) */}
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#888' }}>
          {isLoginView ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLoginView(!isLoginView)} 
            style={{ color: '#2E7D32', fontWeight: 'bold', cursor: 'pointer', textDecoration:'underline' }}
          >
            {isLoginView ? 'Sign Up' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
};

// Styles
const styles = {
  overlay: {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000,
    backdropFilter: 'blur(5px)' // ব্যাকগ্রাউন্ড ব্লার ইফেক্ট
  },
  card: {
    backgroundColor: 'white', padding: '40px', borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)', width: '400px', textAlign: 'center', position: 'relative',
    animation: 'popIn 0.3s ease'
  },
  closeBtn: {
    position: 'absolute', top: '15px', right: '20px', background: 'none', border: 'none',
    fontSize: '28px', cursor: 'pointer', color: '#aaa', transition: 'color 0.3s'
  },
  label: { display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333', fontSize:'14px' },
  input: {
    width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd',
    fontSize: '15px', boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.3s'
  },
  loginBtn: {
    width: '100%', padding: '12px', backgroundColor: '#2E7D32', color: 'white',
    border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
    marginTop: '10px', transition: 'background 0.3s'
  }
};

export default Login;