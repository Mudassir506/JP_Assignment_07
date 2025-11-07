import React, { useState, useEffect } from 'react';
import './Message.css';

const Message = ({ 
  message, 
  type = 'info', 
  duration = 3000,
  onClose,
  ...props 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  return (
    <div className={`message message-${type}`} {...props}>
      <span className="message-text">{message}</span>
      <button className="message-close" onClick={handleClose}>
        ×
      </button>
    </div>
  );
};

// MessageContainer component to manage multiple messages
export const MessageContainer = ({ messages = [] }) => {
  return (
    <div className="message-container">
      {messages.map((msg, index) => (
        <Message key={index} {...msg} />
      ))}
    </div>
  );
};

export default Message;

