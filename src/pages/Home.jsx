import React from 'react';
import Hero3D from '../components/Hero3D';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Building2, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ padding: '0 40px' }}>
      <header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        minHeight: '80vh',
        gap: '40px'
      }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1 }}
        >
          <h1 style={{ fontSize: '4rem', fontWeight: '900', lineHeight: 1.1, marginBottom: '20px' }}>
            Elevate Your <span style={{ color: 'var(--primary)' }}>Future</span> Career
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '30px', maxWidth: '600px' }}>
            The ultimate College Placement Management System (CPMS) to streamline recruitment, 
            track applications, and empower students to land their dream jobs.
          </p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/signup" className="btn-primary" style={{ 
              padding: '16px 42px', 
              fontSize: '1.1rem',
              boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.4)'
            }}>Get Started</Link>
            <Link to="/login" className="btn-primary" style={{ 
              background: 'rgba(255, 255, 255, 0.8)', 
              color: 'var(--primary)', 
              border: '2px solid var(--primary)', 
              padding: '16px 42px', 
              fontSize: '1.1rem',
              backdropFilter: 'blur(10px)'
            }}>Login</Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ flex: 1 }}
        >
          <Hero3D />
        </motion.div>
      </header>

      <section style={{ padding: '100px 0' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '60px' }}>Why Choose CPMS?</h2>
        <div className="dashboard-grid">
          {[
            { icon: <Users size={40} />, title: 'Student Management', desc: 'Comprehensive profiles and skill tracking for every student.' },
            { icon: <Building2 size={40} />, title: 'Company Portal', desc: 'Direct access for recruiters to post jobs and schedule drives.' },
            { icon: <TrendingUp size={40} />, title: 'Real-time Analytics', desc: 'Visualize placement statistics and trends instantly.' },
            { icon: <CheckCircle size={40} />, title: 'Auto-Eligibility', desc: 'Automatically filter students based on company criteria.' }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass" 
              style={{ padding: '30px', textAlign: 'center' }}
            >
              <div style={{ color: 'var(--primary)', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
                {feature.icon}
              </div>
              <h3 style={{ marginBottom: '15px' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 0', background: 'rgba(37, 99, 235, 0.03)', borderRadius: '40px', margin: '0 -40px 100px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '20px' }}>Student <span style={{ color: 'var(--primary)' }}>Success Stories</span></h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '60px' }}>Meet some of our students who landed their dream jobs through CPMS.</p>
        
        <div style={{ display: 'flex', gap: '30px', overflowX: 'auto', padding: '20px 40px', scrollbarWidth: 'none' }}>
          {[
            { name: 'Alex Johnson', company: 'Google', role: 'Software Engineer', initial: 'AJ' },
            { name: 'Sarah Chen', company: 'Microsoft', role: 'Data Scientist', initial: 'SC' },
            { name: 'Michael Ross', company: 'Amazon', role: 'Product Manager', initial: 'MR' },
            { name: 'Emma Wilson', company: 'Meta', role: 'UI/UX Designer', initial: 'EW' }
          ].map((student, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass"
              style={{ minWidth: '280px', padding: '30px', textAlign: 'center' }}
            >
              <div style={{ 
                width: '80px', 
                height: '80px', 
                background: 'var(--primary)', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                margin: '0 auto 20px',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
                boxShadow: '0 10px 20px rgba(37, 99, 235, 0.2)'
              }}>
                {student.initial}
              </div>
              <h3 style={{ marginBottom: '5px' }}>{student.name}</h3>
              <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '15px' }}>Placed at {student.company}</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>"{student.name} secured a {student.role} position with a record-breaking package."</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
