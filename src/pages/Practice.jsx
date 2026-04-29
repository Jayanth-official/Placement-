import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  Calculator, 
  BarChart3, 
  Coffee, 
  BookOpen, 
  Timer,
  BrainCircuit,
  MessageSquare,
  Users,
  Trophy,
  ArrowRight
} from 'lucide-react';

const Practice = () => {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [testStarted, setTestStarted] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);

  const domains = [
    { id: 'software', title: 'Software Engineering', icon: <Code />, color: '#3b82f6' },
    { id: 'accounting', title: 'Accounting', icon: <Calculator />, color: '#8b5cf6' },
    { id: 'finance', title: 'Finance', icon: <BarChart3 />, color: '#10b981' },
    { id: 'hotel', title: 'Hotel Management', icon: <Coffee />, color: '#f59e0b' },
    { id: 'ca', title: 'Chartered Accountancy', icon: <BookOpen />, color: '#ef4444' },
  ];

  const categories = [
    { id: 'aptitude', title: 'Aptitude', icon: <Calculator />, color: '#3b82f6' },
    { id: 'reasoning', title: 'Reasoning', icon: <BrainCircuit />, color: '#8b5cf6' },
    { id: 'communication', title: 'Communication', icon: <MessageSquare />, color: '#10b981' },
    { id: 'softskills', title: 'Soft Skills', icon: <Users />, color: '#f59e0b' },
  ];

  // Helper to generate 50 questions for any category
  const generate50Questions = (baseQuestions) => {
    const fullSet = [...baseQuestions];
    while (fullSet.length < 50) {
      const original = baseQuestions[fullSet.length % baseQuestions.length];
      fullSet.push({
        ...original,
        q: `${original.q} (Variation ${Math.floor(fullSet.length / baseQuestions.length)})`
      });
    }
    return fullSet;
  };

  const softwareQuestions = {
    aptitude: generate50Questions([
      { q: "What is the time complexity of searching an element in a balanced BST?", options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], a: 1 },
      { q: "Which data structure follows LIFO?", options: ["Queue", "Linked List", "Stack", "Heap"], a: 2 },
      { q: "What does SQL stand for?", options: ["Standard Query Language", "Structured Query Language", "Sequential Query Language", "Simple Query Language"], a: 1 },
      { q: "Which is used to uniquely identify a row in a table?", options: ["Foreign Key", "Primary Key", "Index", "Composite Key"], a: 1 },
      { q: "What is a deadlock?", options: ["A fast process", "A state where processes are stuck waiting for each other", "A memory leak", "A finished task"], a: 1 }
    ]),
    reasoning: generate50Questions([
      { q: "Complete the pattern: IF, HG, JK, LM, ...", options: ["NO", "OP", "PQ", "NM"], a: 0 },
      { q: "A, C, F, J, ... What is the next letter?", options: ["L", "M", "N", "O"], a: 3 },
      { q: "If 'APPLE' is 'BQQMF', how is 'ORANGE' written?", options: ["PSBOHF", "PSBOGF", "PTBOHF", "PSCOHF"], a: 0 }
    ]),
    communication: generate50Questions([
      { q: "Primary goal of documentation?", options: ["Length", "Explanation", "Impress clients", "Storage"], a: 1 },
      { q: "How to handle a bug report?", options: ["Ignore", "Argue", "Acknowledge/Ask", "Blame"], a: 2 }
    ]),
    softskills: generate50Questions([
      { q: "Most important aspect of pair programming?", options: ["Solo work", "Collaboration", "Competition", "Criticism"], a: 1 },
      { q: "Handling a missed deadline?", options: ["Hide", "Inform Lead", "Work Secretly", "Blame"], a: 1 }
    ])
  };

  const accountingQuestions = {
    aptitude: generate50Questions([
      { q: "Which of the following is an asset?", options: ["Accounts Payable", "Inventory", "Salary Expense", "Equity"], a: 1 },
      { q: "Golden Rule for Real Accounts:", options: ["Debit receiver", "Debit expenses", "Debit what comes in", "None"], a: 2 }
    ]),
    reasoning: generate50Questions([
      { q: "If 'PROFIT' is 'RTQHKV', how is 'LOSS' coded?", options: ["NQUU", "MQRT", "NQTT", "NRTT"], a: 0 }
    ]),
    communication: generate50Questions([
      { q: "Professional way to request missing receipts?", options: ["Shame", "Polite email", "Threat", "Ignore"], a: 1 }
    ]),
    softskills: generate50Questions([
      { q: "Critical trait for ethical accountant?", options: ["Speed", "Integrity", "Humor", "Charisma"], a: 1 }
    ])
  };

  // Assign questions based on domain
  const getQuestions = (domainId) => {
    if (domainId === 'software') return softwareQuestions;
    if (domainId === 'accounting') return accountingQuestions;
    
    // Default fallback for other domains
    return {
      aptitude: generate50Questions([{ q: "General Aptitude Q1", options: ["A", "B", "C", "D"], a: 0 }]),
      reasoning: generate50Questions([{ q: "General Reasoning Q1", options: ["A", "B", "C", "D"], a: 0 }]),
      communication: generate50Questions([{ q: "General Comm Q1", options: ["A", "B", "C", "D"], a: 0 }]),
      softskills: generate50Questions([{ q: "General Soft Skills Q1", options: ["A", "B", "C", "D"], a: 0 }])
    };
  };

  const handleAnswer = (selectedIndex) => {
    const domainQuestions = getQuestions(selectedDomain.id);
    const currentQuestions = domainQuestions[selectedCategory.id];
    
    if (selectedIndex === currentQuestions[currentQ].a) {
      setScore(prev => prev + 1);
    }
    
    if (currentQ < currentQuestions.length - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      setTestCompleted(true);
    }
  };

  const startTest = (category) => {
    setSelectedCategory(category);
    setTestStarted(true);
    setTestCompleted(false);
    setCurrentQ(0);
    setScore(0);
  };

  const resetTest = () => {
    setSelectedDomain(null);
    setSelectedCategory(null);
    setTestStarted(false);
    setTestCompleted(false);
    setCurrentQ(0);
    setScore(0);
  };

  if (testCompleted) {
    const domainQuestions = getQuestions(selectedDomain.id);
    const totalQuestions = domainQuestions[selectedCategory.id].length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    return (
      <div style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass"
          style={{ padding: '50px', borderRadius: '24px' }}
        >
          <Trophy size={80} color={percentage >= 80 ? '#10b981' : '#f59e0b'} style={{ margin: '0 auto 20px' }} />
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Test Completed!</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '30px' }}>
            You have successfully completed the {selectedCategory.title} test for {selectedDomain.title}.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginBottom: '40px' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>Your Score</p>
              <h3 style={{ fontSize: '3rem', color: 'var(--primary)' }}>{score} <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>/ {totalQuestions}</span></h3>
            </div>
            <div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '5px' }}>Accuracy</p>
              <h3 style={{ fontSize: '3rem', color: percentage >= 80 ? '#10b981' : '#f59e0b' }}>{percentage}%</h3>
            </div>
          </div>
          
          <button className="btn-primary" onClick={resetTest} style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
            Back to Practice Portal
          </button>
        </motion.div>
      </div>
    );
  }

  if (testStarted && selectedCategory) {
    const domainQuestions = getQuestions(selectedDomain.id);
    const currentQuestions = domainQuestions[selectedCategory.id];
    
    return (
      <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem' }}>{selectedDomain.title} - {selectedCategory.title}</h2>
            <p style={{ color: 'var(--text-muted)' }}>Question {currentQ + 1} of {currentQuestions.length}</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'white', padding: '10px 20px', borderRadius: '12px', boxShadow: 'var(--glass-shadow)' }}>
            <Timer size={20} color="var(--primary)" />
            <span style={{ fontWeight: '700' }}>In Progress</span>
          </div>
        </header>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', marginBottom: '30px', overflow: 'hidden' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${((currentQ) / currentQuestions.length) * 100}%` }}
            style={{ height: '100%', background: 'var(--primary)' }}
          />
        </div>

        <motion.div 
          key={currentQ}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass" 
          style={{ padding: '40px' }}
        >
          <h3 style={{ fontSize: '1.4rem', marginBottom: '30px' }}>{currentQuestions[currentQ].q}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {currentQuestions[currentQ].options.map((opt, i) => (
              <button 
                key={i}
                style={{ 
                  padding: '15px 25px', 
                  borderRadius: '12px', 
                  border: '2px solid #e2e8f0', 
                  background: 'white', 
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => e.target.style.borderColor = 'var(--primary)'}
                onMouseOut={(e) => e.target.style.borderColor = '#e2e8f0'}
                onClick={() => handleAnswer(i)}
              >
                {opt}
              </button>
            ))}
          </div>
        </motion.div>

        <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between' }}>
          <button className="btn-primary" style={{ background: '#64748b' }} onClick={resetTest}>Quit Test</button>
          <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
             Score: {score} / {currentQuestions.length}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px' }}>
      <header style={{ marginBottom: '50px', textAlign: 'center' }}>
        <img 
          src="/practice-logo.png" 
          alt="Practice Portal Logo" 
          style={{ width: '120px', height: 'auto', marginBottom: '20px', filter: 'drop-shadow(0 10px 15px rgba(37, 99, 235, 0.2))' }} 
        />
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '15px' }}>Practice <span style={{ color: 'var(--primary)' }}>Portal</span></h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          Select your department and choose a specific skill category to evaluate your expertise.
        </p>
      </header>

      {!selectedDomain ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
          {domains.map((domain) => (
            <motion.div 
              key={domain.id}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass"
              style={{ padding: '30px', cursor: 'pointer', borderTop: `6px solid ${domain.color}` }}
              onClick={() => setSelectedDomain(domain)}
            >
              <div style={{ color: domain.color, marginBottom: '20px' }}>{domain.icon}</div>
              <h3 style={{ marginBottom: '10px' }}>{domain.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
                Access practice tests for {domain.title.toLowerCase()}.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                <ArrowRight size={20} color={domain.color} />
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <AnimatePresence>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ maxWidth: '1000px', margin: '0 auto' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
              <button 
                onClick={() => setSelectedDomain(null)} 
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontWeight: '600' }}
              >
                ← Back to Departments
              </button>
              <h2 style={{ fontSize: '2rem', margin: 0 }}>{selectedDomain.title} Tests</h2>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
              {categories.map((cat) => (
                <motion.div 
                  key={cat.id}
                  whileHover={{ scale: 1.05 }}
                  className="glass"
                  style={{ padding: '30px 20px', cursor: 'pointer', textAlign: 'center', border: '1px solid #e2e8f0' }}
                  onClick={() => startTest(cat)}
                >
                  <div style={{ color: cat.color, marginBottom: '15px', display: 'flex', justifyContent: 'center' }}>
                    {cat.icon}
                  </div>
                  <h3 style={{ marginBottom: '10px', fontSize: '1.2rem' }}>{cat.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>50 Questions</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};

export default Practice;
