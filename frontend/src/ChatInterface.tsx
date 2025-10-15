// frontend/src/ChatInterface.tsx
import React, { useState } from 'react';

const ChatInterface: React.FC = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const API_URL = 'http://localhost:5000/api/chat';

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || loading) return;

    const userMessage = message; 
    setMessage(''); 
    setLoading(true);
    setResponse('AI sedang memproses...');

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();
      
      if (data.success) {
        setResponse(data.data);
      } else {
        setResponse(`[Error Backend]: ${data.error || 'Terjadi kesalahan tidak teridentifikasi.'}`);
      }

    } catch (error: any) {
      setResponse(`[Error Koneksi]: Gagal menghubungi server backend (${error.message}).`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
        maxWidth: '700px', 
        width: '90%', 
        margin: '50px auto', 
        padding: '30px', 
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
        borderRadius: '10px', 
        backgroundColor: 'white' 
    }}>
      <h1 style={{ textAlign: 'center', color: '#007bff' }}>🤖 My AI Chatbot</h1>
      
      {/* Area Tampilan Chat/Respons */}
      <div style={{ 
          minHeight: '200px', 
          padding: '15px', 
          margin: '20px 0', 
          border: '1px solid #ddd', 
          borderRadius: '5px', 
          backgroundColor: '#f9f9f9',
          overflowY: 'auto'
      }}>
        {response ? (
          <div>
            <p style={{ fontWeight: 'bold' }}>AI:</p>
            <p>{loading ? '...' : response}</p>
          </div>
        ) : (
          <p style={{ color: '#aaa' }}>Ketik pesan Anda untuk memulai chat...</p>
        )}
      </div>

      {/* Form Input */}
      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '10px' }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tanyakan sesuatu..."
          disabled={loading}
          style={{ flexGrow: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '5px' }}
        />
        <button 
          type="submit" 
          disabled={loading}
          style={{ padding: '12px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
        >
          {loading ? 'Kirim...' : 'Kirim'}
        </button>
      </form>
    </div>
  );
};

export default ChatInterface;