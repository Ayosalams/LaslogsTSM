import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { GeminiService } from '../services/ai/GeminiService';
import './AIChatWidget.css';

export const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'ai', content: string}[]>([
    { role: 'ai', content: 'Hello! I am LasLogTSM Assistant, powered by Google Gemini. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const gemini = new GeminiService();

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const response = await gemini.generateLogisticsResponse(userMsg);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'ai', content: response }]);
        setLoading(false);
      }, 800);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'ai', content: 'Sorry, I encountered an error.' }]);
      setLoading(false);
    }
  };

  return (
    <>
      <button className="ai-chat-fab" onClick={() => setIsOpen(true)}>
        <MessageSquare size={24} />
      </button>
      {isOpen && (
        <div className="chat-window card">
          <div className="chat-header">
            <h3>AI Assistant</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}><X size={18}/></button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble ${msg.role}`}>{msg.content}</div>
            ))}
            {loading && <div className="chat-bubble ai loading">...</div>}
          </div>
          <div className="chat-input-area">
            <input
              type="text"
              placeholder="Ask about rates, loads, or status..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSend()}
            />
            <button className="send-btn" onClick={handleSend} disabled={loading || !input.trim()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};