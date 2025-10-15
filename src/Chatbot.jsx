import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

// Simple bot response logic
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
    { id: 1, text: 'Hello! I am a friendly chatbot. How can I assist you?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Function to scroll to the bottom of the message list
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Scroll to bottom whenever messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    // Add user message to the list
    const newUserMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
    };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot thinking and responding
    setTimeout(() => {
      const botResponseText = getBotResponse(inputValue);
      const newBotMessage = {
        id: messages.length + 2,
        text: botResponseText,
        sender: 'bot',
      };
      setMessages(prevMessages => [...prevMessages, newBotMessage]);
      setIsLoading(false);
    }, 1500); // 1.5 second delay
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h2>Chatbot Assistant 🤖</h2>
      </div>
      <div className="chatbot-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.sender}`}>
            {message.text}
          </div>
        ))}
        {isLoading && <div className="message bot typing-indicator"><span></span><span></span><span></span></div>}
        <div ref={messagesEndRef} />
      </div>
      <form className="chatbot-input-form" onSubmit={handleSendMessage}>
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