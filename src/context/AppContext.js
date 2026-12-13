import React, { createContext, useContext, useState } from 'react';
import { ME, contacts, NAME_COLORS } from '../data/contacts';
import { seedChats } from '../data/chats';
import { seedMessages } from '../data/messages';
import { buildColors, ACCENTS } from '../theme/theme';
import { nowTime } from '../utils';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState(ACCENTS[0].color);
  const [textScale, setTextScale] = useState(1);
  const [user, setUser] = useState(ME);
  const [chats, setChats] = useState(seedChats);
  const [messages, setMessages] = useState(seedMessages);

  const c = buildColors(dark, accent);
  const fs = (n) => Math.round(n * textScale * 10) / 10; // scaled font size

  const getContact = (id) => (id === 'me' ? { ...user, status: 'online' } : contacts.find((x) => x.id === id));
  const getChat = (id) => chats.find((x) => x.id === id);
  const chatTitle = (chat) => (chat.type === 'private' ? getContact(chat.contactId).name : chat.name);
  const chatColor = (chat) => (chat.type === 'private' ? getContact(chat.contactId).color : chat.color);

  // Last message info shown in the chat list.
  const lastMessage = (chat) => {
    if (chat.type === 'channel') {
      const p = chat.posts[chat.posts.length - 1];
      return p ? { text: p.text || 'Photo', time: p.time } : { text: 'No posts yet', time: '' };
    }
    const list = (messages[chat.id] || []).filter((x) => x.kind !== 'date');
    const last = list[list.length - 1];
    if (!last) return { text: 'No messages yet', time: '' };
    if (last.kind === 'service') return { text: last.text, time: '' };
    let text = last.text;
    if (chat.type === 'group') {
      const who = last.from === 'me' ? 'You' : getContact(last.from).name.split(' ')[0];
      text = who + ': ' + text;
    }
    return { text, time: last.listTime || last.time, out: last.from === 'me', read: last.read };
  };

  const sendMessage = (chatId, text) => {
    const id = chatId + '-' + Date.now();
    const msg = { id, from: 'me', text, time: nowTime(), read: false };
    setMessages((p) => ({ ...p, [chatId]: [...(p[chatId] || []), msg] }));
    setChats((p) => {
      const chat = p.find((x) => x.id === chatId);
      return chat ? [chat, ...p.filter((x) => x.id !== chatId)] : p;
    });
    // Simulate the "read" tick appearing a moment later.
    setTimeout(() => {
      setMessages((p) => ({
        ...p,
        [chatId]: (p[chatId] || []).map((x) => (x.id === id ? { ...x, read: true } : x)),
      }));
    }, 1500);
  };

  const markRead = (chatId) => setChats((p) => p.map((x) => (x.id === chatId && x.unread ? { ...x, unread: 0 } : x)));
  const toggleMute = (chatId) => setChats((p) => p.map((x) => (x.id === chatId ? { ...x, muted: !x.muted } : x)));

  // Returns the private chat id for a contact, creating the chat if needed.
  const getOrCreatePrivateChat = (contactId) => {
    const id = 'p-' + contactId;
    if (!chats.find((x) => x.id === id)) {
      setChats((p) => [{ id, type: 'private', contactId, pinned: false, muted: false, unread: 0 }, ...p]);
      setMessages((p) => ({ ...p, [id]: [] }));
    }
    return id;
  };

  const createGroup = (name, memberIds) => {
    const id = 'g' + Date.now();
    const chat = {
      id, type: 'group', name, color: NAME_COLORS[chats.length % NAME_COLORS.length],
      description: 'Group created by you.', members: ['me', ...memberIds], admin: 'me',
      pinned: false, muted: false, unread: 0,
    };
    setChats((p) => [chat, ...p]);
    setMessages((p) => ({
      ...p,
      [id]: [
        { id: id + 'd', kind: 'date', label: 'Today' },
        { id: id + 's', kind: 'service', text: 'You created the group "' + name + '"' },
      ],
    }));
    return id;
  };

  const createChannel = (name, description) => {
    const id = 'ch' + Date.now();
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'channel';
    const chat = {
      id, type: 'channel', name, description: description || 'No description yet.',
      link: 't.me/' + slug, subscribers: 1, color: NAME_COLORS[(chats.length + 3) % NAME_COLORS.length],
      pinned: false, muted: false, unread: 0,
      posts: [{ id: id + '-1', text: 'Welcome to ' + name + '!', time: nowTime(), views: '1', reactions: [] }],
    };
    setChats((p) => [chat, ...p]);
    return id;
  };

  const value = {
    c, fs, dark, accent, textScale, setDark, setAccent, setTextScale,
    user, setUser, contacts, chats, messages,
    getContact, getChat, chatTitle, chatColor, lastMessage,
    sendMessage, markRead, toggleMute, getOrCreatePrivateChat, createGroup, createChannel,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}