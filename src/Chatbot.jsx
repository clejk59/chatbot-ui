import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

// Simple bot response logic (can be expanded)
const getBotResponse = (userInput) => {
  const lowerCaseInput = userInput.toLowerCase();
  if (lowerCaseInput.includes('hello') || lowerCaseInput.includes('hi')) {
    return 'Hello there! How can I help you today?';
  } else if (lowerCaseInput.includes('help')) {
    return 'Sure, I can help. What do you need assistance with?';
  } else if (lowerCaseInput.includes('bye')) {
    return 'Goodbye! Have a great day.';
  } else {
    return "I'm not sure how to respond to that. Can you ask me something else?";
  }
};

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { id: 1, type: 'text', content: 'Hello! Send me a message or an image.', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newUserMessage = {
      id: Date.now(),
      type: 'text',
      content: inputValue,
      sender: 'user',
    };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    setTimeout(() => {
      const botResponseText = getBotResponse(inputValue);
      const newBotMessage = {
        id: Date.now() + 1,
        type: 'text',
        content: botResponseText,
        sender: 'bot',
      };
      setMessages(prevMessages => [...prevMessages, newBotMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const newUserMessage = {
        id: Date.now(),
        type: 'image',
        content: reader.result, // base64 string
        sender: 'user',
      };
      setMessages(prevMessages => [...prevMessages, newUserMessage]);
      setIsLoading(true);

      setTimeout(() => {
        const newBotMessage = {
          id: Date.now() + 1,
          type: 'text',
          content: 'Nice image! What else can I help with?',
          sender: 'bot',
        };
        setMessages(prevMessages => [...prevMessages, newBotMessage]);
        setIsLoading(false);
      }, 1500);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>Chatbot Assistant 🤖</h2>
      </div>
      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender} ${message.type === 'image' ? 'image-message' : ''}`}>
            {message.type === 'text' ? (
              message.content
            ) : (
              <img src={message.content} alt="User upload" className="message-image" />
            )}
          </div>
        ))}
        {isLoading && <div className="message bot typing-indicator"><span></span><span></span><span></span></div>}
        <div ref={messagesEndRef} />
      </div>
      <form className="chatbot-input-form" onSubmit={handleSendMessage}>
        <button
          type="button"
          className="attachment-button"
          onClick={() => fileInputRef.current.click()}
          aria-label="Attach file"
        >
          📎
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageChange}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type your message..."
          aria-label="Chat input"
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Chatbot;