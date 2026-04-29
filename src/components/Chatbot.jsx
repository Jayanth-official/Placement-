import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Chatbot.css';

const PREDEFINED_ANSWERS = {
  "hello": "Hello! I'm your Placement Assistant. How can I help you today?",
  "hi": "Hi there! Looking for placement opportunities?",
  "placement": "We have several companies visiting this month, including TechCorp, SoftSolutions, and DataSystems. Check the dashboard for details!",
  "companies": "Currently, TechCorp and SoftSolutions are actively recruiting. You can find more in the 'Companies' section.",
  "resume": "A good resume should be clear, concise, and highlight your technical skills. Try our Resume Builder!",
  "interview": "Focus on your data structures, algorithms, and project explanations. Good luck!",
  "eligibility": "Most companies require a CGPA of 7.5 or above and no active backlogs.",
  "deadline": "The registration deadline for TechCorp is next Friday.",
  "help": "You can ask about companies, eligibility, resume tips, or interview prep!",
  "default": "I'm not sure about that. Would you like to contact the placement coordinator?"
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your Placement Assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = { text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot thinking
    setTimeout(() => {
      const lowerInput = inputText.toLowerCase();
      let response = PREDEFINED_ANSWERS.default;

      for (const key in PREDEFINED_ANSWERS) {
        if (lowerInput.includes(key)) {
          response = PREDEFINED_ANSWERS[key];
          break;
        }
      }

      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 600);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="chatbot-wrapper">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="chatbot-window glass"
          >
            <div className="chatbot-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Bot size={24} />
                <h3>Placement AI</h3>
              </div>
              <button className="chatbot-close" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, idx) => (
                <div key={idx} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chatbot-input-area">
              <input
                type="text"
                className="chatbot-input"
                placeholder="Type your question..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button 
                className="chatbot-send" 
                onClick={handleSend}
                disabled={!inputText.trim()}
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
};

export default Chatbot;
