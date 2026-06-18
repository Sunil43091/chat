import React, { useState, useEffect, useRef } from 'react';
import { db } from './firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';

function App() {
  const [user, setUser] = useState(localStorage.getItem('chat_user') || '');
  const [inputUser, setInputUser] = useState('');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Listen to database for real-time updates
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = [];
      snapshot.forEach((doc) => {
        msgs.push({ id: doc.id, ...doc.data() });
      });
      setMessages(msgs);
    });
    return () => unsubscribe();
  }, [user]);

  // Scroll to bottom when a new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (inputUser.trim()) {
      localStorage.setItem('chat_user', inputUser.trim());
      setUser(inputUser.trim());
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    await addDoc(collection(db, 'messages'), {
      text: newMessage.trim(),
      sender: user,
      createdAt: serverTimestamp()
    });
    setNewMessage('');
  };

  if (!user) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', fontFamily: 'sans-serif', backgroundColor: '#f0f2f5' }}>
        <form onSubmit={handleLogin} style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
          <h2>Enter Chat Name</h2>
          <input type="text" placeholder="Your Name" value={inputUser} onChange={(e) => setInputUser(e.target.value)} style={{ padding: '10px', width: '200px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ccc' }} /><br />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#075E54', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Join Chat</button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', fontFamily: 'sans-serif', backgroundColor: '#e5ddd5' }}>
      {/* Top Header */}
      <div style={{ backgroundColor: '#075E54', color: 'white', padding: '15px', fontWeight: 'bold', fontSize: '18px' }}>
        🟢 Public Chat (Logged in as: {user})
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {messages.map((msg) => {
          const isMe = msg.sender === user;
          return (
            <div key={msg.id} style={{ alignSelf: isMe ? 'flex-end' : 'flex-start', backgroundColor: isMe ? '#d9fdd3' : '#ffffff', padding: '10px', borderRadius: '8px', maxWidth: '70%', boxShadow: '0 1px 1px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '11px', color: '#667781', fontWeight: 'bold', marginBottom: '2px' }}>{msg.sender}</div>
              <div style={{ fontSize: '15px', color: '#111b21', wordBreak: 'break-word' }}>{msg.text}</div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box Area */}
      <form onSubmit={sendMessage} style={{ display: 'flex', padding: '10px', backgroundColor: '#f0f2f5' }}>
        <input type="text" placeholder="Type a message..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} style={{ flex: 1, padding: '12px', borderRadius: '20px', border: '1px solid #ccc', marginRight: '10px', outline: 'none' }} />
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#00a884', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>Send</button>
      </form>
    </div>
  );
}

export default App;
