import React, { useState, useEffect, useRef } from 'react';
import '../styles/ChatbotApp.css';

function ChatbotApp() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Welcome to Herbora! How can I assist you with herbal candy making or recipe suggestions?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    candyInterest: '',
    registrationComplete: false
  });
  const [currentStep, setCurrentStep] = useState('welcome');
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const processRegistration = async () => {
    try {
      // Simulate successful registration
      addMessage("Processing your registration...", 'bot');
      
      setTimeout(() => {
        addMessage("Thank you for signing up with Herbora! We'll send you an email with candy-making tips and updates shortly.", 'bot');
        setFormData({...formData, registrationComplete: true});
        setCurrentStep('complete');
      }, 1500);
      
      // Here you can integrate Google Sheets or backend API
      // const response = await fetch('your-api-endpoint', { ... });

    } catch (error) {
      addMessage("Sorry, we encountered an error. Please try again later or contact us at info@herbora.com", 'bot');
    }
  };

  const getCandyInfo = (query) => {
    const text = query.toLowerCase();
    
    if (text.includes('recipe') || text.includes('how to make')) {
      return '🍬 To make herbal candy, we recommend using natural ingredients like ginger, turmeric, and lemongrass. You can start by boiling the herbs in water, then add sugar or honey to create a delicious, healthy treat!';
    }

    if (text.includes('ingredient') || text.includes('what do I need')) {
      return '🌿 Essential ingredients for herbal candy include herbs like mint, ginger, and hibiscus, along with sweeteners like honey or organic sugar. You can also experiment with flavors like lemon, lavender, and cinnamon!';
    }
    
    if (text.includes('benefit') || text.includes('why herbal candy')) {
      return '🌱 Herbal candies are a great way to enjoy the benefits of herbs in a delicious and portable form. They can help with digestion, boost immunity, and provide natural energy, all while satisfying your sweet tooth!';
    }
    
    if (text.includes('workshop') || text.includes('learn more')) {
      return '🎓 Join our upcoming workshops where we teach you the art of making herbal candies! You can register through the chatbot and receive all the necessary details.';
    }

    if (text.includes('cost') || text.includes('price')) {
      return '💰 Herbal candy-making workshops are priced at $30 per session. We provide all the ingredients and tools you need to create your own candies during the workshop!';
    }

    return null;
  };

  const handleNextStep = (userInput) => {
    const candyInfo = getCandyInfo(userInput);

    if ((currentStep === 'welcome' || currentStep === 'complete') && candyInfo) {
      addMessage(candyInfo, 'bot');
      
      if (currentStep === 'welcome') {
        setTimeout(() => {
          addMessage("Would you like to join our herbal candy-making workshop? (Yes/No)", 'bot');
        }, 1000);
      }
      return;
    }

    switch(currentStep) {
      case 'welcome':
        if (userInput.toLowerCase().includes('yes') || 
            userInput.toLowerCase().includes('register') || 
            userInput.toLowerCase().includes('sign up')) {
          addMessage("Great! To join Herbora's workshop, I'll need some information. What's your full name?", 'bot');
          setCurrentStep('name');
        } else if (userInput.toLowerCase().includes('no')) {
          addMessage("No problem! Feel free to ask me any questions about herbal candy making or join us later.", 'bot');
        } else {
          addMessage("I'm here to help you sign up for herbal candy workshops or answer any questions. Would you like to join now? (Yes/No)", 'bot');
        }
        break;
      case 'name':
        setFormData({...formData, name: userInput});
        addMessage("Thanks, " + userInput + "! What's your email address?", 'bot');
        setCurrentStep('email');
        break;
      case 'email':
        if (userInput.includes('@') && userInput.includes('.')) {
          setFormData({...formData, email: userInput});
          addMessage("Great! Now, what's your phone number?", 'bot');
          setCurrentStep('phone');
        } else {
          addMessage("That doesn't look like a valid email. Please provide a valid email address.", 'bot');
        }
        break;
      case 'phone':
        setFormData({...formData, phone: userInput});
        addMessage("What types of herbal candies are you most interested in making? (Ginger, Mint, Hibiscus, or All)", 'bot');
        setCurrentStep('candies');
        break;
      case 'candies':
        setFormData({...formData, candyInterest: userInput});
        addMessage(`Thank you for your information! Let me confirm:
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Interested in: ${userInput}

Is this correct? (Yes/No)`, 'bot');
        setCurrentStep('confirm');
        break;
      case 'confirm':
        if (userInput.toLowerCase() === 'yes' || userInput.toLowerCase() === 'y') {
          processRegistration();
        } else {
          addMessage("Let's restart. What's your full name?", 'bot');
          setCurrentStep('name');
        }
        break;
      case 'complete':
        if (userInput.toLowerCase().includes('yes') || 
            userInput.toLowerCase().includes('more info') ||
            userInput.toLowerCase().includes('question')) {
          addMessage("What would you like to know about herbal candy making? You can ask about recipes, ingredients, benefits, or workshops.", 'bot');
        } else if (userInput.toLowerCase().includes('no') || 
                  userInput.toLowerCase().includes('goodbye') || 
                  userInput.toLowerCase().includes('bye')) {
          addMessage("Thank you for signing up! We look forward to seeing you at the Herbora workshop. Have a great day!", 'bot');
        } else {
          const candyResponse = getCandyInfo(userInput);
          if (candyResponse) {
            addMessage(candyResponse, 'bot');
          } else {
            addMessage("Is there anything else you'd like to know about herbal candy making?", 'bot');
          }
        }
        break;
      default:
        addMessage("I'm here to help you join the herbal candy-making workshop. Do you want to start registration?", 'bot');
        setCurrentStep('welcome');
    }
  };

  const addMessage = (text, sender) => {
    setMessages(prevMessages => [...prevMessages, { text, sender }]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    
    addMessage(input, 'user');
    handleNextStep(input);
    setInput('');
  };

  return (
    <div className="chatbot-container">
      {/* Chat toggle button */}
      <button 
        className={`chat-toggle ${isOpen ? 'open' : ''}`} 
        onClick={toggleChat}
      >
        {isOpen ? (
          <span>&times;</span>
        ) : (
          <div className="chat-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
          </div>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="header-logo">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
            <div className="header-text">
              <h3>Herbora Assistant</h3>
              <p>Herbal Candy Making & Workshops</p>
            </div>
          </div>
          
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div 
                key={index} 
                className={`message ${message.sender === 'bot' ? 'bot-message' : 'user-message'}`}
              >
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          <form className="chat-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Type your message..."
              className="chat-input"
            />
            <button type="submit" className="send-button">Send</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default ChatbotApp;
