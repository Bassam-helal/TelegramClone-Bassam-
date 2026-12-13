import React, { useState } from 'react';
import { View, Text, TextInput, SectionList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import ChatRow from '../components/ChatRow';
import { openChat } from '../utils';

// Screen 5: filters local data while typing; results grouped into Chats and Messages.
export default function GlobalSearchScreen({ navigation }) {
  const { c, fs, chats, messages, chatTitle, chatColor, getContact } = useApp();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();

  const chatHits = query ? chats.filter((ch) => chatTitle(ch).toLowerCase().includes(query)) : [];
  const messageHits = [];
  if (query) {
    chats.forEach((ch) => {
      const texts = ch.type === 'channel' ? ch.posts : messages[ch.id] || [];
      texts.forEach((m) => {
        if (m.text && !m.kind && m.text.toLowerCase().includes(query)) {
          const who = m.from === 'me' ? 'You' : m.from ? getContact(m.from).name.split(' ')[0] : '';
          messageHits.push({ id: m.id, chat: ch, text: m.text, time: m.time, who });
        }
      });
    });
  }
  const sections = [];
  if (chatHits.length) sections.push({ title: 'Chats', data: chatHits.map((x) => ({ kind: 'chat', chat: x, id: x.id })) });
  if (messageHits.length) sections.push({ title: 'Messages', data: messageHits.map((x) => ({ kind: 'msg', ...x })) });

  const renderItem = ({ item }) => {
    if (item.kind === 'chat') return <ChatRow chat={item.chat} onPress={() => openChat(navigation, item.chat)} />;
    return (
      <TouchableOpacity onPress={() => openChat(navigation, item.chat)} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8 }}>
        <Avatar name={chatTitle(item.chat)} color={chatColor(item.chat)} size={48} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <View style={{ flexDirection: 'row' }}>
            <Text numberOfLines={1} style={{ flex: 1, color: c.text, fontSize: fs(16), fontWeight: '600' }}>{chatTitle(item.chat)}</Text>
            <Text style={{ color: c.sub, fontSize: fs(12) }}>{item.time}</Text>
          </View>
          <Text numberOfLines={2} style={{ color: c.sub, fontSize: fs(14), marginTop: 2 }}>
            {item.who ? item.who + ': ' : ''}{item.text}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header
        onBack={() => navigation.goBack()}
        center={
          <TextInput
            autoFocus
            value={q}
            onChangeText={setQ}
            placeholder="Search"
            placeholderTextColor="rgba(255,255,255,0.7)"
            style={{ color: '#fff', fontSize: 18, height: 44 }}
          />
        }
        right={q ? (
          <TouchableOpacity onPress={() => setQ('')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
        ) : null}
      />
      {sections.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 }}>
          <Ionicons name="search" size={56} color={c.badgeMuted} />
          <Text style={{ color: c.sub, fontSize: 16, marginTop: 12, textAlign: 'center' }}>
            {query ? 'No results for "' + q.trim() + '"' : 'Search chats, channels and messages'}
          </Text>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(i) => i.kind + i.id}
          renderItem={renderItem}
          keyboardShouldPersistTaps="handled"
          renderSectionHeader={({ section }) => (
            <Text style={{ color: c.accent, fontWeight: '700', fontSize: 14, backgroundColor: c.bg2, paddingHorizontal: 16, paddingVertical: 6 }}>{section.title}</Text>
          )}
        />
      )}
    </View>
  );
}