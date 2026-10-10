import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Chatbot.module.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{sender: 'ai' | 'user', text: string}[]>([
    { sender: 'ai', text: 'Hi! I am your AI Career Assistant. How can I help you improve your resume?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text: input }]);
    setInput('');
    
    // Mock AI Response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: 'That is a great question. Based on your profile, you should focus on adding quantifiable metrics to your recent role. For example, "Increased performance by 20%".' 
      }]);
    }, 1000);
  };

  return (
    <>
      <button className={styles.fab} onClick={() => setIsOpen(true)}>
        <MessageSquare size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={styles.chatWindow}
          >
            <div className={styles.header}>
              <div className={styles.headerTitle}>
                <MessageSquare size={18} /> AI Career Assistant
              </div>
              <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className={styles.messages}>
              {messages.map((msg, i) => (
                <div key={i} className={msg.sender === 'ai' ? styles.msgAi : styles.msgUser}>
                  {msg.text}
                </div>
              ))}
            </div>
            
            <div className={styles.inputArea}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about your resume..." 
                className={styles.input}
              />
              <button className={styles.sendBtn} onClick={handleSend}>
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
