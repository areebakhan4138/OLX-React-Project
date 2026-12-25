import React, { useEffect, useRef, useState } from 'react';
import './ChatBox.css';

const QUICK_CHIPS = [
  'Is it available?',
  'Final price?',
  'Where to inspect?',
  'Send phone number',
];

export default function ChatBox({ isOpen, onClose, product, sellerName = 'Ahmad Khan' }) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const endRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setMessages([
      {
        id: 1,
        from: 'seller',
        text: `Assalam-o-Alaikum! ${product?.title || 'This item'} is still available. Feel free to ask anything.`,
      },
    ]);
  }, [isOpen, product?.id, product?.title]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const getAutoReply = (msg) => {
    const q = msg.toLowerCase();
    if (q.includes('price')) {
      return 'The price is slightly negotiable after an in-person inspection.';
    }
    if (q.includes('inspect') || q.includes('where')) {
      return `It is located in ${product?.location || 'Karachi'}. You can visit after 4:00 PM.`;
    }
    if (q.includes('phone') || q.includes('number')) {
      return 'Call/WhatsApp: 0300-1234567';
    }
    return 'Yes, it is still available. When would you like to come take a look?';
  };

  const sendText = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, { id: Date.now(), from: 'user', text: trimmed }]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'seller', text: getAutoReply(trimmed) },
      ]);
    }, 550);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendText(input);
  };

  return (
    <div className="chat-overlay" onClick={onClose}>
      <div className="chat-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="chat-header">
          <div>
            <div className="chat-seller-name">Chat with {sellerName}</div>
            <div className="chat-status">● Online</div>
          </div>
          <button type="button" className="chat-close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {product && (
          <div className="chat-product-bar">
            {product.image && <img src={product.image} alt={product.title} />}
            <div>
              <div className="chat-product-title">{product.title}</div>
              <div className="chat-product-price">{product.price}</div>
            </div>
          </div>
        )}

        <div className="chat-messages">
          {messages.map((m) => (
            <div key={m.id} className={`chat-bubble ${m.from}`}>
              {m.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="chat-chips">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className="chat-chip"
              onClick={() => sendText(chip)}
            >
              {chip}
            </button>
          ))}
        </div>

        <form className="chat-input-row" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="chat-send-btn">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}