import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, Briefcase, Award, Download, Eye } from 'lucide-react';

const ResumeBuilder = () => {
  const [formData, setFormData] = useState({
    name: 'Alex Johnson',
    email: 'alex.j@college.edu',
    phone: '+1 234 567 890',
    summary: 'A highly motivated student looking for a software engineering position.',
    education: 'B.Tech in Computer Science - University of Excellence',
    experience: 'Intern at TechCorp - Assisted in developing web applications.',
    skills: 'React, JavaScript, Node.js, CSS, SQL',
    awards: 'Dean\'s List 2023, Hackathon Winner 2024'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const downloadResume = () => {
    window.print();
  };

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800' }}>AI Resume <span style={{ color: 'var(--primary)' }}>Builder</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Build a professional, ATS-friendly resume in minutes.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Editor Side */}
        <div className="glass" style={{ padding: '30px', height: 'fit-content' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
            <User size={24} color="var(--primary)" />
            <h3 style={{ margin: 0 }}>Personal Information</h3>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input name="name" className="input-field" placeholder="Full Name" value={formData.name} onChange={handleChange} />
            <div style={{ display: 'flex', gap: '15px' }}>
              <input name="email" className="input-field" placeholder="Email" value={formData.email} onChange={handleChange} />
              <input name="phone" className="input-field" placeholder="Phone" value={formData.phone} onChange={handleChange} />
            </div>
            <textarea name="summary" className="input-field" style={{ minHeight: '100px' }} placeholder="Professional Summary" value={formData.summary} onChange={handleChange} />
            
            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '10px 0' }} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <GraduationCap size={24} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Education</h3>
            </div>
            <textarea name="education" className="input-field" placeholder="Degrees, Universities, GPA" value={formData.education} onChange={handleChange} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px', marginBottom: '10px' }}>
              <Briefcase size={24} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Experience</h3>
            </div>
            <textarea name="experience" className="input-field" style={{ minHeight: '100px' }} placeholder="Internships, Projects" value={formData.experience} onChange={handleChange} />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px', marginBottom: '10px' }}>
              <Award size={24} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Skills & Awards</h3>
            </div>
            <input name="skills" className="input-field" placeholder="Technical Skills (comma separated)" value={formData.skills} onChange={handleChange} />
            <input name="awards" className="input-field" placeholder="Certifications & Awards" value={formData.awards} onChange={handleChange} />
          </div>
        </div>

        {/* Preview Side */}
        <div style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)' }}>
              <Eye size={18} />
              <span>Live Preview</span>
            </div>
            <button onClick={downloadResume} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Download size={18} /> Download PDF
            </button>
          </div>

          <motion.div 
            id="resume-preview"
            className="glass"
            style={{ 
              background: 'white', 
              padding: '40px', 
              borderRadius: '0', 
              minHeight: '800px',
              boxShadow: '0 30px 60px rgba(0,0,0,0.1)',
              color: '#1e293b'
            }}
          >
            <h1 style={{ fontSize: '2.5rem', margin: '0 0 5px', color: '#0f172a' }}>{formData.name}</h1>
            <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '20px' }}>{formData.email} | {formData.phone}</p>
            
            <section style={{ marginBottom: '30px' }}>
              <h4 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Summary</h4>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{formData.summary}</p>
            </section>

            <section style={{ marginBottom: '30px' }}>
              <h4 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Education</h4>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{formData.education}</p>
            </section>

            <section style={{ marginBottom: '30px' }}>
              <h4 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Experience</h4>
              <p style={{ fontSize: '0.95rem', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{formData.experience}</p>
            </section>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <section>
                <h4 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Skills</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {formData.skills.split(',').map((skill, i) => (
                    <span key={i} style={{ background: '#f1f5f9', padding: '4px 10px', borderRadius: '4px', fontSize: '0.85rem' }}>{skill.trim()}</span>
                  ))}
                </div>
              </section>
              <section>
                <h4 style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '5px', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '1px' }}>Awards</h4>
                <p style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>{formData.awards}</p>
              </section>
            </div>
          </motion.div>
        </div>
      </div>
      
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #resume-preview, #resume-preview * { visibility: visible; }
          #resume-preview { position: absolute; left: 0; top: 0; width: 100%; box-shadow: none !important; }
        }
      `}</style>
    </div>
  );
};

export default ResumeBuilder;
