import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, RefreshCw, CheckCircle, Copy } from 'lucide-react';
import './App.css';
import confetti from 'canvas-confetti'; // Install with: npm install canvas-confetti

const App = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your technical support assistant. I can help you with login issues, browser problems, performance issues, and feature questions. What can I help you with today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [showAgentButton, setShowAgentButton] = useState(false);
  const [reactions, setReactions] = useState({});
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [waveBot, setWaveBot] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setWaveBot(true);
    const timer = setTimeout(() => setWaveBot(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Knowledge base for common issues
  const knowledgeBase = {
    login: {
      keywords: ['login', 'sign in', 'password', 'account', 'access', 'authenticate'],
      solutions: [
        "Let's troubleshoot your login issue:",
        "1. **Clear your browser cache and cookies**",
        "2. **Try incognito/private browsing mode**",
        "3. **Ensure you're using the correct email/username**",
        "4. **Check if Caps Lock is on**",
        "5. **Try the 'Forgot Password' option**",
        "",
        "If none of these work, your account might be locked. Would you like me to connect you with a human agent?"
      ]
    },
    browser: {
      keywords: ['browser', 'chrome', 'firefox', 'safari', 'edge', 'compatibility', 'javascript'],
      solutions: [
        "Browser compatibility issue detected. Here's what to try:",
        "1. **Update your browser** to the latest version",
        "2. **Enable JavaScript** in your browser settings",
        "3. **Disable browser extensions** temporarily",
        "4. **Clear browser data** (cache, cookies, local storage)",
        "5. **Try a different browser** as a test",
        "",
        "**Recommended browsers:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+"
      ]
    },
    performance: {
      keywords: ['slow', 'loading', 'performance', 'lag', 'freeze', 'timeout', 'speed'],
      solutions: [
        "Let's improve your app performance:",
        "1. **Check your internet connection** - try speedtest.net",
        "2. **Close unnecessary browser tabs** and applications",
        "3. **Clear browser cache** - this can free up memory",
        "4. **Disable browser extensions** that might interfere",
        "5. **Try refreshing the page** (Ctrl+F5 or Cmd+Shift+R)",
        "",
        "If the issue persists, it might be server-side. Check our status page or try again in a few minutes."
      ]
    },
    features: {
      keywords: ['feature', 'function', 'button', 'upload', 'download', 'save', 'export'],
      solutions: [
        "Feature not working as expected? Let's check:",
        "1. **Verify your account permissions** - you might need an upgrade",
        "2. **Check if the feature is available** in your subscription plan",
        "3. **Try refreshing the page** - temporary glitch fix",
        "4. **Clear browser cache** - old data might interfere",
        "5. **Check file formats and size limits** (for uploads)",
        "",
        "What specific feature are you having trouble with?"
      ]
    },
    error: {
      keywords: ['error', '404', '500', 'crash', 'broken', 'not working', 'failed'],
      solutions: [
        "I see you're encountering an error. Here's the troubleshooting steps:",
        "1. **Note the exact error message** - screenshot if possible",
        "2. **Try refreshing the page** (Ctrl+F5 or Cmd+Shift+R)",
        "3. **Clear browser cache and cookies**",
        "4. **Check if other users report similar issues** on our status page",
        "5. **Try the same action in incognito mode**",
        "",
        "If you can share the specific error message, I can provide more targeted help."
      ]
    }
  };

  const quickActions = [
    { label: "Login Problems", key: "login" },
    { label: "Browser Issues", key: "browser" },
    { label: "Slow Performance", key: "performance" },
    { label: "Feature Not Working", key: "features" }
  ];

  const suggestedQuestions = [
    "How do I reset my password?",
    "Why is my app running slow?",
    "Which browsers are supported?",
    "How do I upload a file?"
  ];

  const findBestMatch = (userInput) => {
    const input = userInput.toLowerCase();
    let bestMatch = null;
    let highestScore = 0;

    for (const [category, data] of Object.entries(knowledgeBase)) {
      const score = data.keywords.reduce((acc, keyword) => {
        return input.includes(keyword) ? acc + 1 : acc;
      }, 0);

      if (score > highestScore) {
        highestScore = score;
        bestMatch = category;
      }
    }

    return bestMatch;
  };

  const generateResponse = (userInput) => {
    const category = findBestMatch(userInput);

    setShowAgentButton(false);

    if (category) {
      return knowledgeBase[category].solutions.join('\n');
    }

    if (userInput.toLowerCase().includes('thank')) {
      return "You're welcome! Is there anything else I can help you with today?";
    }

    setShowAgentButton(true);

    return `I understand you're having an issue. While I search for the best solution, here are some general troubleshooting steps:

1. **Refresh the page** (Ctrl+F5 or Cmd+Shift+R)
2. **Clear your browser cache**
3. **Try incognito/private mode**
4. **Check your internet connection**

Could you provide more specific details about what you're experiencing? For example:
- What were you trying to do?
- What error message (if any) did you see?
- Which browser are you using?`;
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(inputValue);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      inputRef.current?.focus();
    }, 1500);
  };

  const handleQuickAction = (key) => {
    const response = knowledgeBase[key].solutions.join('\n');
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      content: response,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, botMessage]);
  };

  const handleCopy = (content, id) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1200);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 1,
        type: 'bot',
        content: "Hello! I'm your technical support assistant. I can help you with login issues, browser problems, performance issues, and feature questions. What can I help you with today?",
        timestamp: new Date()
      }
    ]);
  };

  const handleAgentConnect = () => {
    const botMessage = {
      id: Date.now(),
      type: 'bot',
      content: "A human agent will join the chat soon. Please wait...",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, botMessage]);
    setShowAgentButton(false);
  };

  const handleReaction = (messageId, emoji) => {
    setReactions(prev => ({
      ...prev,
      [messageId]: emoji
    }));
  };

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    setShowScrollButton(scrollHeight - scrollTop - clientHeight > 100);
  };

  const handleScrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatMessage = (content) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <div key={index} className="font-bold text-blue-600 my-1">{line.slice(2, -2)}</div>;
      }
      if (line.match(/^\d+\./)) {
        return <div key={index} className="ml-4 my-1">{line}</div>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <div key={index} className="my-1">{line}</div>;
    });
  };

  return (
    <div className="min-h-screen animated-bg py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <div className="flex items-center gap-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-full">
              <Bot size={24} className={waveBot ? "wave" : ""} />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Technical Support Assistant</h1>
              <p className="text-blue-100">Get instant help with your web application issues</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600 mb-2">Quick Help:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.key}
                  onClick={() => handleQuickAction(action.key)}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleClearChat}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm hover:bg-gray-300 transition-colors"
            title="Clear chat"
          >
            Clear Chat
          </button>
        </div>

        {/* Messages */}
        <div
          className="h-96 overflow-y-auto p-4 space-y-4"
          onScroll={handleScroll}
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.type === 'bot' && (
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-blue-600" />
                </div>
              )}
              <div
                className={`max-w-md rounded-lg p-3 relative message-bubble ${
                  message.type === 'user'
                    ? 'user-gradient text-white'
                    : 'bot-gradient text-gray-900'
                }`}
              >
                <div className="text-sm">{formatMessage(message.content)}</div>
                <div className="text-xs opacity-70 mt-2 flex items-center gap-2">
                  {message.timestamp.toLocaleTimeString()}
                  {message.type === 'bot' && (
                    <>
                      <button
                        className="ml-2 text-blue-600 hover:text-blue-800"
                        title="Copy response"
                        onClick={() => handleCopy(message.content, message.id)}
                      >
                        <Copy size={14} />
                        {copiedId === message.id && <span className="ml-1 text-green-600">Copied!</span>}
                      </button>
                      <span className="ml-2">React:</span>
                      {['👍', '😊', '❓'].map((emoji) => (
                        <button
                          key={emoji}
                          className="ml-1"
                          onClick={() => handleReaction(message.id, emoji)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem' }}
                          aria-label={`React with ${emoji}`}
                        >
                          {emoji}
                        </button>
                      ))}
                      {reactions[message.id] && (
                        <span className="ml-2 emoji-popup">{reactions[message.id]}</span>
                      )}
                    </>
                  )}
                </div>
                <span className="message-timestamp">{message.timestamp.toLocaleString()}</span>
              </div>
              {message.type === 'user' && (
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User size={16} className="text-white" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Bot size={16} className="text-blue-600" />
              </div>
              <div className="max-w-md rounded-lg p-3 bg-gray-100 text-gray-800">
                <div className="flex items-center gap-1">
                  <RefreshCw size={14} className="animate-spin" />
                  <span className="text-sm">Typing...</span>
                </div>
              </div>
            </div>
          )}

          {showAgentButton && (
            <div className="flex justify-start">
              <button
                onClick={handleAgentConnect}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Connect with Human Agent
              </button>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
        {showScrollButton && (
          <button
            onClick={handleScrollToBottom}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              background: '#2563eb',
              color: 'white',
              borderRadius: '9999px',
              padding: '0.75rem 1rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              zIndex: 100
            }}
            aria-label="Scroll to bottom"
          >
            ↓
          </button>
        )}

        {/* Input */}
        <div className="p-4 bg-gray-50 border-t">
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Describe your issue or ask a question..."
              aria-label="Chat input"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              aria-label="Send message"
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => setInputValue(q)}
                className="px-2 py-1 bg-gray-200 text-gray-700 rounded-full text-xs hover:bg-gray-300 transition-colors"
                style={{ marginTop: '0.25rem' }}
              >
                {q}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
            <CheckCircle size={12} />
            <span>Available 24/7 • Average response time: instant</span>
          </div>
        </div>
      </div>
      <div className="mascot" title="Hi! 👋">
        🦄
      </div>
    </div>
  );
};

export default App;