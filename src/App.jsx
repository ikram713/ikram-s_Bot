import { useState, useRef, useEffect } from "react";
import { Moon, Send, Bot, Sun, Sparkles, Trash2, Zap, User } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState([
    { 
      sender: "bot", 
      text: "Hello! I'm IkramBot 🤖",
      timestamp: new Date()
    },
    { 
      sender: "bot", 
      text: "How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

const sendMessage = async () => {
  if (!input.trim()) return;

  const newMessage = { 
    sender: "user", 
    text: input,
    timestamp: new Date()
  };
  setMessages(prev => [...prev, newMessage]);
  setInput("");
  setIsTyping(true);

  try {
    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: input })
    });

    const data = await response.json();
    
    if (data.status === 'success') {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { 
          sender: "bot", 
          text: data.answer,
          timestamp: new Date(),
          media: data.media // You can use this to display images/links
        }]);
      }, 1000); // Reduced delay since we're getting real responses
    } else {
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Chat error:', error);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        sender: "bot", 
        text: "Sorry, I'm having trouble connecting to the server. Please try again later.",
        timestamp: new Date()
      }]);
    }, 1000);
  }
};

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      { 
        sender: "bot", 
        text: "Hello! I'm IkramBot 🤖",
        timestamp: new Date()
      },
      { 
        sender: "bot", 
        text: "How can I assist you today?",
        timestamp: new Date()
      }
    ]);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`min-h-screen dynamic-bg flex items-center justify-center p-4 transition-all duration-500 ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="glass-effect text-white p-6 rounded-t-2xl flex justify-between items-center shadow-2xl border-b border-opacity-20 relative overflow-hidden">
          {/* Animated background particles */}
          <div className="absolute inset-0 particles-bg"></div>
          
          <div className="flex items-center space-x-4 relative z-10">
            <div className="relative">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse-slow shadow-lg">
                <Bot size={28} className="text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-900"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                IkramBot
              </h1>
              <p className="text-sm text-gray-300 flex items-center mt-1">
                <span className="flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                Online • AI Assistant
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 relative z-10">
            <button 
              onClick={clearChat}
              className="px-4 py-2 text-sm bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 rounded-xl transition-all duration-300 hover:scale-105 flex items-center space-x-2 shadow-lg"
            >
              <Trash2 size={16} />
              <span>Clear</span>
            </button>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-3 rounded-xl bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-600 hover:to-gray-700 transition-all duration-300 hover:scale-110 hover:rotate-12 shadow-lg"
            >
              {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-blue-400" />}
            </button>
          </div>
        </div>

        {/* Chat Container */}
        <div className="glass-effect rounded-b-2xl shadow-2xl border border-opacity-20 border-t-0 backdrop-blur-xl">
          {/* Messages Area */}
          <div className="h-96 overflow-y-auto p-6 space-y-6 messages-container">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} message-item`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`flex ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"} items-end space-x-3 max-w-full`}>
                  {/* Avatar */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                    msg.sender === "user" 
                      ? "bg-gradient-to-r from-blue-500 to-purple-600" 
                      : "bg-gradient-to-r from-gray-700 to-gray-800"
                  }`}>
                    {msg.sender === "user" ? (
                      <User size={20} className="text-white" />
                    ) : (
                      <Bot size={20} className="text-white" />
                    )}
                  </div>
                  
                  {/* Message Bubble */}
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl message-bubble transform transition-all duration-300 hover:scale-105 ${
                      msg.sender === "user" 
                        ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-none shadow-xl" 
                        : "bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-bl-none shadow-xl border border-gray-700"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <p className="text-xs mt-2 text-right opacity-70 text-gray-300">
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start message-item">
                <div className="flex items-end space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-gray-700 to-gray-800 flex items-center justify-center shadow-lg">
                    <Bot size={20} className="text-white" />
                  </div>
                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-2xl rounded-bl-none px-4 py-3 shadow-lg border border-gray-700">
                    <div className="flex space-x-1">
                      <div className="typing-bar"></div>
                      <div className="typing-bar"></div>
                      <div className="typing-bar"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="flex border-t border-gray-700 border-opacity-50 p-4 bg-transparent">
            <div className="flex-1 relative">
              <input
                type="text"
                className="w-full rounded-l-xl px-4 py-4 outline-none bg-gray-900 bg-opacity-70 text-white border border-gray-700 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-30 transition-all duration-300 text-sm"
                placeholder="Type your message... (Press Enter to send)"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
              />
              {input.length === 0 && (
                <Zap size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 animate-pulse" />
              )}
            </div>
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-r-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 shadow-lg font-medium"
            >
              <Send size={18} className="transform transition-transform duration-300 hover:translate-x-1" />
              <span>Send</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-4">
          <p className="text-gray-400 text-sm flex items-center justify-center space-x-2">
            <Sparkles size={14} className="text-purple-400" />
            <span>Powered by AI • Built with React</span>
            <Sparkles size={14} className="text-purple-400" />
          </p>
        </div>

        {/* Floating particles */}
        <div className="floating-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="floating-particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;