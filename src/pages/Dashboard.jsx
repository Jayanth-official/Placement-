import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FileText, Calendar, Bell } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { title: 'Applied', value: '12', icon: <Briefcase color="#3b82f6" /> },
    { title: 'Interviews', value: '4', icon: <Calendar color="#10b981" /> },
    { title: 'Offers', value: '2', icon: <FileText color="#f59e0b" /> },
    { title: 'Notifications', value: '5', icon: <Bell color="#ef4444" /> },
  ];

  const jobs = [
    { company: 'Google', role: 'Software Engineer', status: 'In Review', date: 'Oct 24' },
    { company: 'Microsoft', role: 'Product Manager', status: 'Interview', date: 'Oct 22' },
    { company: 'Meta', role: 'Data Scientist', status: 'Rejected', date: 'Oct 15' },
    { company: 'Amazon', role: 'SDE-I', status: 'Offer', date: 'Oct 10' },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Welcome back, <span style={{ color: 'var(--primary)' }}>Alex!</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's what's happening with your placements today.</p>
      </header>

      <div className="dashboard-grid" style={{ marginBottom: '40px' }}>
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass" 
            style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            <div style={{ background: 'rgba(255,255,255,0.5)', padding: '15px', borderRadius: '12px' }}>
              {stat.icon}
            </div>
            <div>
              <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '4px' }}>{stat.title}</h4>
              <p style={{ fontSize: '1.8rem', fontWeight: '800' }}>{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass" 
          style={{ padding: '30px' }}
        >
          <h3 style={{ marginBottom: '24px' }}>Recent Applications</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Company</th>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Role</th>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Status</th>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '16px 0', fontWeight: '600' }}>{job.company}</td>
                  <td style={{ padding: '16px 0' }}>{job.role}</td>
                  <td style={{ padding: '16px 0' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '0.8rem',
                      background: job.status === 'Offer' ? '#dcfce7' : job.status === 'Rejected' ? '#fee2e2' : '#fef9c3',
                      color: job.status === 'Offer' ? '#166534' : job.status === 'Rejected' ? '#991b1b' : '#854d0e'
                    }}>
                      {job.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 0', color: 'var(--text-muted)' }}>{job.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass" 
          style={{ padding: '30px' }}
        >
          <h3 style={{ marginBottom: '24px' }}>Upcoming Drives</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {[
              { company: 'Netflix', date: 'Oct 28', time: '10:00 AM' },
              { company: 'Uber', date: 'Oct 30', time: '02:30 PM' },
              { company: 'Tesla', date: 'Nov 02', time: '09:00 AM' }
            ].map((drive, i) => (
              <div key={i} style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                <div style={{ background: 'var(--primary)', color: 'white', padding: '10px', borderRadius: '8px', textAlign: 'center', minWidth: '60px' }}>
                  <div style={{ fontSize: '0.7rem' }}>OCT</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: '800' }}>{drive.date.split(' ')[1]}</div>
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>{drive.company}</h4>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{drive.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '30px', background: 'transparent', border: '1px solid var(--primary)', color: 'var(--primary)' }}>View Calendar</button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
