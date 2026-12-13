import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { useApp } from '../context/AppContext';

// One row of the chat list: avatar, title, preview, time, unread badge, pin/mute icons.
export default function ChatRow({ chat, onPress }) {
  const { c, fs, chatTitle, chatColor, lastMessage } = useApp();
  const last = lastMessage(chat);
  const title = chatTitle(chat);
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={onPress} style={{ flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 9, alignItems: 'center' }}>
      <Avatar name={title} color={chatColor(chat)} size={56} />
      <View style={{ flex: 1, marginLeft: 12, borderBottomWidth: 0.5, borderBottomColor: c.border, paddingBottom: 9 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {chat.type !== 'private' && (
            <Ionicons name={chat.type === 'group' ? 'people' : 'megaphone'} size={15} color={c.sub} style={{ marginRight: 4 }} />
          )}
          <Text numberOfLines={1} style={{ flexShrink: 1, color: c.text, fontSize: fs(16), fontWeight: '600' }}>{title}</Text>
          {chat.muted && <Ionicons name="volume-mute" size={14} color={c.sub} style={{ marginLeft: 5 }} />}
          <View style={{ flex: 1 }} />
          {last.out && <Ionicons name={last.read ? 'checkmark-done' : 'checkmark'} size={16} color={c.tick} style={{ marginRight: 3 }} />}
          <Text style={{ color: c.sub, fontSize: fs(12) }}>{last.time}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
          <Text numberOfLines={1} style={{ flex: 1, color: c.sub, fontSize: fs(14) }}>{last.text}</Text>
          {chat.unread > 0 ? (
            <View style={{ minWidth: 22, height: 22, borderRadius: 11, paddingHorizontal: 6, marginLeft: 8, backgroundColor: chat.muted ? c.badgeMuted : c.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ color: '#fff', fontSize: 12, fontWeight: '700' }}>{chat.unread}</Text>
            </View>
          ) : chat.pinned ? (
            <Ionicons name="pin" size={16} color={c.sub} style={{ marginLeft: 8 }} />
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}