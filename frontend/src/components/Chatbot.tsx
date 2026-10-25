import { useState } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Chatbot.module.css';

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'How do I improve my ATS score?',
  'Suggest stronger bullet points',
  'What skills should I learn first?',
  'Explain the 6-second recruiter view'
];

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      sender: 'ai', 
      text: 'Hi! I am your AI Career Intelligence Advisor. How can I assist you with your resume, ATS optimization, or interview prep?' 
    }
  ]);
  const [input, setInput] = useState('');

  const sendCustom = (text: string) => {
    if (!text.trim()) return;

    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');

    // AI Response Simulation
    setTimeout(() => {
      let reply = 'That is an excellent question! Focus on using the Google "X-Y-Z formula": Accomplished [X], as measured by [Y], by doing [Z]. This guarantees quantifiable proof that both recruiters and ATS algorithms favor.';
      const lower = text.toLowerCase();
      if (lower.includes('ats')) {
        reply = 'To boost your ATS score: 1) Align exact keywords from the target JD in your Skills and Experience sections, 2) Keep standard section titles like "Experience", and 3) Avoid tables, text boxes, or dual-column layouts.';
      } else if (lower.includes('skill')) {
        reply = 'Target the "Critical" priority gaps identified in your report first. Gaining proficiency in just 2-3 key missing skills often lifts ATS match percentage by 15-25%.';
      } else if (lower.includes('recruiter') || lower.includes('6-second')) {
        reply = 'Human recruiters immediately search for your recent Job Title, relevant tech stack keywords, and recognizable impact numbers in the top half of your first page.';
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 800);
  };

  const handleSend = () => {
    sendCustom(input);
  };

  return (
    <>
      <button 
        className={styles.fab} 
        onClick={() => setIsOpen(true)}
        aria-label="Open AI Career Assistant"
        title="Chat with AI Career Assistant"
      >
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={styles.chatWindow}
          >
            <div className={styles.header}>
              <div className={styles.headerInfo}>
                <div className={styles.avatar}>
                  <Bot size={18} />
                </div>
                <div>
                  <div className={styles.headerTitle}>AI Career Advisor</div>
                  <div className={styles.statusIndicator}>
                    <span className={styles.statusDot} /> Online • Gemini Intelligence
                  </div>
                </div>
              </div>
              <button 
                className={styles.closeBtn} 
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
            
            <div className={styles.messages}>
              {messages.map((msg, i) => (
                <div key={i} className={msg.sender === 'ai' ? styles.msgAi : styles.msgUser}>
                  {msg.sender === 'ai' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '4px' }}>
                      <Sparkles size={11} /> AI Advisor
                    </div>
                  )}
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Quick Prompt Chips */}
            <div className={styles.quickPrompts}>
              {QUICK_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  className={styles.quickChip}
                  onClick={() => sendCustom(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
            
            <div className={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about resume tips, ATS..." 
                className={styles.input}
              />
              <button className={styles.sendBtn} onClick={handleSend} aria-label="Send message">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
