'use client';

import { useEffect, useRef, useState } from 'react';

const WEBHOOK_URL =
  'https://n8n-n8n.lyacea.easypanel.host/webhook/711b94a6-e10a-4423-8d90-7bec508134f1';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: '¡Hola! Soy tu asistente de soporte. ¿En qué puedo ayudarte hoy?',
      side: 'bot'
    }
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');

  const messagesRef = useRef(null);
  const sessionIdRef = useRef(
    'session_' + Math.random().toString(36).substr(2, 9)
  );

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight;
    }
  }, [messages, typing]);

  async function sendMessage() {
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { text: userText, side: 'user' }]);
    setInput('');
    setTyping(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatInput: userText,
          sessionId: sessionIdRef.current,
          action: 'sendMessage'
        })
      });

      if (!response.ok) throw new Error('Error de red');

      const data = await response.json();
      const botText =
        data.output ||
        (data[0] && data[0].output) ||
        'No he podido procesar tu solicitud.';

      setMessages((prev) => [...prev, { text: botText, side: 'bot' }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          text:
            'Lo siento, hubo un error de conexión. Inténtalo de nuevo más tarde.',
          side: 'bot'
        }
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        id="chat-trigger"
        onClick={() => setOpen(!open)}
      >
        💬
      </button>

      {/* Ventana de chat */}
      {open && (
        <div id="chat-window">
          <div id="chat-header">Soporte IA</div>

          <div id="chat-messages" ref={messagesRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.side}`}>
                {msg.text}
              </div>
            ))}
          </div>

          {typing && (
            <div id="typing-indicator" className="typing">
              La IA está respondiendo...
            </div>
          )}

          <div id="chat-input-area">
            <input
              type="text"
              placeholder="Escribe tu duda..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              autoComplete="off"
            />
            <button id="send-btn" onClick={sendMessage}>
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
