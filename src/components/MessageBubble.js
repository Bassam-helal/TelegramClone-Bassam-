import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { useApp } from '../context/AppContext';

/**
 * Reusable message bubble (used by private chats, group chats and the
 * Chat Appearance preview).
 *  - outgoing messages: right side, accent-tinted bubble, tick icon
 *  - incoming messages: left side; in groups also avatar + coloured sender name
 * Colours and font size come from the theme in AppContext, so changing the
 * theme / accent / text size in Settings updates every bubble instantly.
 */
export default function MessageBubble({ msg, isGroup }) {
  const { c, fs, getContact } = useApp();
  const out = msg.from === 'me';
  const sender = !out ? getContact(msg.from) : null;
  const showSender = isGroup && sender;

  return (
    <View style={{ flexDirection: 'row', justifyContent: out ? 'flex-end' : 'flex-start', alignItems: 'flex-end', paddingHorizontal: 8, marginVertical: 2 }}>
      {showSender && (
        <View style={{ marginRight: 6 }}>
          <Avatar name={sender.name} color={sender.color} size={32} />
        </View>
      )}
      <View
        style={{
          maxWidth: '78%',
          paddingHorizontal: 10,
          paddingTop: 6,
          paddingBottom: 4,
          backgroundColor: out ? c.bubbleOut : c.bubbleIn,
          borderRadius: 16,
          borderBottomRightRadius: out ? 4 : 16,
          borderBottomLeftRadius: out ? 16 : 4,
        }}
      >
        {showSender && (
          <Text style={{ color: sender.color, fontWeight: '700', fontSize: fs(14), marginBottom: 2 }}>{sender.name}</Text>
        )}
        <Text style={{ color: c.text, fontSize: fs(16) }}>{msg.text}</Text>
        <View style={{ flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', marginTop: 2 }}>
          <Text style={{ fontSize: fs(11), color: c.meta }}>{msg.time}</Text>
          {out && (
            <Ionicons name={msg.read ? 'checkmark-done' : 'checkmark'} size={fs(15)} color={c.tick} style={{ marginLeft: 3 }} />
          )}
        </View>
      </View>
    </View>
  );
}