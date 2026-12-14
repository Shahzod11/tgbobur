
import React, { useState, useMemo, useRef, useEffect } from "react";
import "./App.css";

const initialChats = [
  {
    id: 1,
    name: "Saved Messages",
    avatar: "🔖",
    color: "#7896cc",
    message: "Design inspiration",
    time: "15:42",
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "Welcome to your Telegram clone!", mine: false, time: "15:40" },
      { id: 2, text: "This is your saved messages chat.", mine: true, time: "15:42" }
    ]
  },
  {
    id: 2,
    name: "Alex Morgan",
    avatar: "A",
    color: "#e7a47e",
    message: "See you tomorrow!",
    time: "15:38",
    unread: 2,
    online: true,
    messages: [
      { id: 1, text: "Hey! How are you?", mine: false, time: "15:30" },
      { id: 2, text: "I'm good, what about you?", mine: true, time: "15:32" },
      { id: 3, text: "Everything is great!", mine: false, time: "15:35" },
      { id: 4, text: "See you tomorrow!", mine: false, time: "15:38" }
    ]
  },
  {
    id: 3,
    name: "Design Team",
    avatar: "D",
    color: "#8b83ce",
    message: "Maria: New design is ready",
    time: "15:21",
    unread: 5,
    online: false,
    messages: [
      { id: 1, text: "Let's discuss the new interface.", mine: false, time: "15:15" },
      { id: 2, text: "New design is ready!", mine: false, time: "15:21" }
    ]
  },
  {
    id: 4,
    name: "Mom",
    avatar: "M",
    color: "#d58fa8",
    message: "Don't forget your keys",
    time: "14:50",
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "Don't forget your keys!", mine: false, time: "14:50" }
    ]
  },
  {
    id: 5,
    name: "David",
    avatar: "D",
    color: "#72a9a1",
    message: "Thanks bro 👍",
    time: "14:12",
    unread: 0,
    online: true,
    messages: [
      { id: 1, text: "Thanks bro 👍", mine: false, time: "14:12" }
    ]
  },
  {
    id: 6,
    name: "Frontend Developers",
    avatar: "💻",
    color: "#5798b9",
    message: "John: Check this code",
    time: "13:45",
    unread: 12,
    online: false,
    messages: [
      { id: 1, text: "Anyone working with React?", mine: false, time: "13:40" },
      { id: 2, text: "Check this code", mine: false, time: "13:45" }
    ]
  },
  {
    id: 7,
    name: "Sarah Wilson",
    avatar: "S",
    color: "#c58cce",
    message: "❤️",
    time: "12:30",
    unread: 0,
    online: false,
    messages: [
      { id: 1, text: "Have a nice day!", mine: false, time: "12:30" }
    ]
  }
];

function Icon({ name, size = 22 }) {
  const paths = {
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    more: <><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
    attach: <path d="m21.4 11.1-8.5 8.5a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.5 3.5 0 0 1 5 5l-9.2 9.2a1.5 1.5 0 0 1-2.1-2.1l8.5-8.5"/>,
    smile: <><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>,
    info: <><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></>,
    back: <path d="m15 18-6-6 6-6"/>,
    close: <path d="m18 6-12 12M6 6l12 12"/>
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [chats, setChats] = useState(initialChats);
  const [activeId, setActiveId] = useState(2);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [mobileChat, setMobileChat] = useState(false);
  const messagesEndRef = useRef(null);

  const activeChat = chats.find(c => c.id === activeId);

  const filteredChats = useMemo(() =>
    chats.filter(c => c.name.toLowerCase().includes(search.toLowerCase())),
    [chats, search]
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeId, chats]);

  function openChat(id) {
    setActiveId(id);
    setMobileChat(true);
    setChats(prev => prev.map(c =>
      c.id === id ? { ...c, unread: 0 } : c
    ));
  }

  function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    setChats(prev => prev.map(c =>
      c.id === activeId
        ? {
            ...c,
            message: message,
            time: now,
            messages: [
              ...c.messages,
              {
                id: Date.now(),
                text: message.trim(),
                mine: true,
                time: now
              }
            ]
          }
        : c
    ));

    setMessage("");
  }

  return (
    <div className="telegram-app">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileChat ? "hide-mobile" : ""}`}>
        <div className="sidebar-top">
          <button className="icon-btn">
            <Icon name="menu"/>
          </button>

          <div className="search-box">
            <Icon name="search" size={19}/>
            <input
              placeholder="Search"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span className="search-shortcut">Ctrl K</span>
          </div>
        </div>

        <div className="chat-list">
          {filteredChats.map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${activeId === chat.id ? "selected" : ""}`}
              onClick={() => openChat(chat.id)}
            >
              <div className="avatar" style={{background: chat.color}}>
                {chat.avatar}
                {chat.online && <span className="online-dot"/>}
              </div>

              <div className="chat-info">
                <div className="chat-title-row">
                  <span className="chat-name">{chat.name}</span>
                  <span className="chat-time">{chat.time}</span>
                </div>
                <div className="chat-preview-row">
                  <span className="chat-preview">{chat.message}</span>
                  {chat.unread > 0 && (
                    <span className="unread">{chat.unread}</span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {filteredChats.length === 0 && (
            <div className="no-results">No chats found</div>
          )}
        </div>

        <button className="floating-add" title="New message">
          <Icon name="plus" size={27}/>
        </button>
      </aside>

      {/* CHAT AREA */}
      <main className={`chat-area ${mobileChat ? "show-mobile" : ""}`}>
        {activeChat ? (
          <>
            <header className="chat-header">
              <button className="icon-btn mobile-back" onClick={() => setMobileChat(false)}>
                <Icon name="back"/>
              </button>

              <div className="header-avatar" style={{background: activeChat.color}}>
                {activeChat.avatar}
              </div>

              <div className="header-user">
                <div className="header-name">{activeChat.name}</div>
                <div className="header-status">
                  {activeChat.online ? "online" : "last seen recently"}
                </div>
              </div>

              <div className="header-actions">
                <button className="icon-btn" title="Search">
                  <Icon name="search"/>
                </button>
                <button className="icon-btn" title="Call">
                  <Icon name="phone"/>
                </button>
                <button className="icon-btn" title="More" onClick={() => setShowMenu(!showMenu)}>
                  <Icon name="more"/>
                </button>
                {showMenu && (
                  <div className="header-menu">
                    <button onClick={() => setShowMenu(false)}>View profile</button>
                    <button onClick={() => setShowMenu(false)}>Mute notifications</button>
                    <button onClick={() => setShowMenu(false)}>Clear history</button>
                  </div>
                )}
              </div>
            </header>

            <section className="messages-area">
              <div className="date-divider">
                <span>December 14</span>
              </div>

              {activeChat.messages.map(msg => (
                <div
                  key={msg.id}
                  className={`message-row ${msg.mine ? "mine" : ""}`}
                >
                  <div className="message-bubble">
                    <div className="message-text">{msg.text}</div>
                    <div className="message-meta">
                      <span>{msg.time}</span>
                      {msg.mine && <span className="checks">✓✓</span>}
                    </div>
                  </div>
                </div>
              ))}

              <div ref={messagesEndRef}/>
            </section>

            <form className="message-composer" onSubmit={sendMessage}>
              <button type="button" className="composer-icon">
                <Icon name="attach"/>
              </button>

              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Message..."
              />

              <button type="button" className="composer-icon">
                <Icon name="smile"/>
              </button>

              <button
                type="submit"
                className={`send-button ${message.trim() ? "active" : ""}`}
                title="Send message"
              >
                <Icon name="send"/>
              </button>
            </form>
          </>
        ) : (
          <div className="empty-chat">Select a chat to start messaging</div>
        )}
      </main>
    </div>
  );
}
