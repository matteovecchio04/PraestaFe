import { useState, useRef, useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import { mockConversations } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'ora';
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}g`;
}

export default function Chat() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState(mockConversations);
  const [activeId, setActiveId] = useState(conversations[0]?.id || null);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const active = conversations.find(c => c.id === activeId);
  const other = active?.participants.find(p => p.id !== user?.id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeId, active?.messages.length]);

  const sendMessage = () => {
    if (!input.trim() || !active) return;
    const msg = {
      id: 'm' + Date.now(),
      senderId: user.id,
      text: input.trim(),
      time: new Date().toISOString(),
      read: true,
    };
    setConversations(prev => prev.map(c =>
      c.id === activeId
        ? { ...c, messages: [...c.messages, msg], lastMessage: msg.text, lastMessageAt: msg.time }
        : c
    ));
    setInput('');
    inputRef.current?.focus();
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <Layout noFooter>
      <div className="max-w-5xl mx-auto h-[calc(100vh-4rem)] flex border-x border-gray-100 dark:border-gray-800">
        {/* ── Sidebar ── */}
        <div className={`${activeId ? 'hidden sm:flex' : 'flex'} w-full sm:w-72 md:w-80 flex-col border-r border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950`}>
          <div className="p-4 border-b border-gray-100 dark:border-gray-800">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">Messaggi</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map(conv => {
              const convOther = conv.participants.find(p => p.id !== user?.id);
              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveId(conv.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors ${conv.id === activeId ? 'bg-primary-50 dark:bg-primary-900/20 border-r-2 border-primary-500' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <Avatar src={convOther?.avatar} name={convOther?.name} size="md" />
                    {conv.unread > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 bg-primary-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white truncate">{convOther?.name}</span>
                      <span className="text-[10px] text-gray-400 flex-shrink-0 ml-1">{timeAgo(conv.lastMessageAt)}</span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 truncate">{conv.lastMessage}</p>
                    {conv.item && (
                      <span className="text-[10px] text-primary-600 dark:text-primary-400 truncate block">{conv.item.title}</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Conversation ── */}
        {active ? (
          <div className="flex-1 flex flex-col bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
              <button
                className="sm:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400"
                onClick={() => setActiveId(null)}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <Avatar src={other?.avatar} name={other?.name} size="sm" />
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">{other?.name}</p>
                {active.item && (
                  <p className="text-xs text-gray-400 truncate max-w-[200px]">Re: {active.item.title}</p>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {active.messages.map(msg => {
                const isMe = msg.senderId === user?.id;
                return (
                  <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} gap-2`}>
                    {!isMe && <Avatar src={other?.avatar} name={other?.name} size="xs" className="mt-auto flex-shrink-0" />}
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${isMe ? 'bg-primary-500 text-white rounded-br-sm' : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-100 dark:border-gray-700 rounded-bl-sm'}`}>
                      {msg.text}
                      <div className={`text-[10px] mt-1 ${isMe ? 'text-primary-100' : 'text-gray-400'}`}>
                        {new Date(msg.time).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}
                        {isMe && (
                          <span className="ml-1">{msg.read ? '✓✓' : '✓'}</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-end gap-3">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Scrivi un messaggio…"
                  className="flex-1 px-4 py-2.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none max-h-28 overflow-y-auto"
                />
                <Button onClick={sendMessage} disabled={!input.trim()} className="flex-shrink-0 !rounded-2xl !px-4 !py-2.5">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </Button>
              </div>
              <p className="text-[10px] text-gray-400 dark:text-gray-600 mt-1 ml-1">Invio con Enter · Nuova riga con Shift+Enter</p>
            </div>
          </div>
        ) : (
          <div className="flex-1 hidden sm:flex flex-col items-center justify-center text-center bg-gray-50 dark:bg-gray-900">
            <span className="text-4xl mb-3">💬</span>
            <p className="text-base font-semibold text-gray-700 dark:text-gray-300">Seleziona una conversazione</p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 max-w-xs">I tuoi messaggi con gli altri utenti appariranno qui.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
