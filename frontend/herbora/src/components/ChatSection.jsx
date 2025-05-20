import React, { useState } from 'react';
// import "bootstrap/dist/css/bootstrap.min.css"; // Remove this line if it was here
import './ChatSection.css'; // Import your custom CSS

const initialMessages = [
  {
    sender: 'Iynul',
    time: '9:20 am',
    text: 'I would request everyone to use hibiscus leaves and petals.'
  },
  {
    sender: 'Executive Meenakshi',
    time: '9:23 am',
    text: 'Yeah sure, we will try it out and let you know. I have also heard somewhere that hibiscus holds so much health benefits.'
  }
];

export default function ChatSection() {
  const [messages, setMessages] = useState(initialMessages);
  const [newMsg, setNewMsg] = useState('');

  const handleSend = () => {
    if (!newMsg.trim()) return;
    setMessages([
      ...messages,
      {
        sender: 'You',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: newMsg
      }
    ]);
    setNewMsg('');
  };

  return (
    <div className="card h-100 shadow-sm"> {/* h-100, shadow-sm need custom styles */}
      <div className="card-header bg-success text-white"> {/* card-header, bg-success, text-white need custom styles */}
        <h5 className="mb-0">Community Chat</h5> {/* mb-0 needs custom style */}
      </div>
      <div
        className="card-body overflow-auto" 
        style={{ maxHeight: '400px', background: '#f8f9fa' }} // Keep inline styles for height and background
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={`d-flex mb-3 ${ /* d-flex, mb-3 need custom styles */
              m.sender === 'You' ? 'justify-content-end' : 'justify-content-start' /* justify-content-end/start need custom styles */
            }`}
          >
            <div
              className={`p-2 rounded ${ /* p-2, rounded need custom styles */
                m.sender === 'You' ? 'bg-success text-white' : 'bg-white' /* bg-success/white, text-white need custom styles */
              }`}
              style={{ maxWidth: '75%' }} // Keep inline style for max-width
            >
              <div className="small text-muted"> {/* small, text-muted need custom styles */}
                {m.sender}
                <span className="float-end ms-2">{m.time}</span> {/* float-end, ms-2 need custom styles */}
              </div>
              <div>{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="card-footer d-flex"> {/* card-footer, d-flex need custom styles */}
        <input
          type="text"
          className="form-control1 me-2" 
          placeholder="Type message"
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="btn-success" style={{backgroundColor:"green"}} onClick={handleSend}> {/* btn, btn-success need custom styles */}
          Send
        </button>
      </div>
    </div>
  );
}