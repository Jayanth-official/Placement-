import React from 'react';
import { motion } from 'framer-motion';
import { Users, Building, FileCheck, ShieldAlert } from 'lucide-react';

const Admin = () => {
  const adminStats = [
    { label: 'Total Students', value: '1,240', icon: <Users />, color: '#3b82f6' },
    { label: 'Active Companies', value: '85', icon: <Building />, color: '#8b5cf6' },
    { label: 'Placed Students', value: '450', icon: <FileCheck />, color: '#10b981' },
    { label: 'Pending Approvals', value: '28', icon: <ShieldAlert />, color: '#f59e0b' },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem' }}>Admin Control Center</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage student placements and company relations.</p>
        </div>
        <button className="btn-primary">+ Add New Placement Drive</button>
      </header>

      <div className="dashboard-grid" style={{ marginBottom: '40px' }}>
        {adminStats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass" 
            style={{ padding: '24px', borderLeft: `6px solid ${stat.color}` }}
          >
            <div style={{ color: stat.color, marginBottom: '15px' }}>{stat.icon}</div>
            <h4 style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>{stat.label}</h4>
            <p style={{ fontSize: '2rem', fontWeight: '800' }}>{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass" style={{ padding: '30px' }}>
        <h3 style={{ marginBottom: '24px' }}>Pending Student Verifications</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[
            { name: 'Sarah Miller', dept: 'Computer Science', gpa: '3.9', files: 'Resume, ID' },
            { name: 'James Wilson', dept: 'Mechanical Eng.', gpa: '3.7', files: 'Resume' },
            { name: 'Elena Rodriguez', dept: 'Electrical Eng.', gpa: '3.8', files: 'Resume, ID, Marks' }
          ].map((student, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '15px', 
              background: 'rgba(255,255,255,0.3)',
              borderRadius: '12px'
            }}>
              <div>
                <h4 style={{ margin: 0 }}>{student.name}</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.dept} • GPA: {student.gpa}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: '#dcfce7', color: '#166534', cursor: 'pointer', fontWeight: '600' }}>Approve</button>
                <button style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: '#fee2e2', color: '#991b1b', cursor: 'pointer', fontWeight: '600' }}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
