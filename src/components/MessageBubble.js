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
          maxWidth: '80%',
          paddingHorizontal: 12,
          paddingTop: 7,
          paddingBottom: 5,
          backgroundColor: out ? c.bubbleOut : c.bubbleIn,
          borderRadius: 18,
          borderBottomRightRadius: out ? 5 : 18,
          borderBottomLeftRadius: out ? 18 : 5,
          elevation: out ? 0 : 1,
        }}
      >
        {showSender && (
          <Text style={{ color: sender.color, fontWeight: '600', fontSize: fs(14), marginBottom: 1 }}>{sender.name}</Text>
        )}
        <Text style={{ color: c.text, fontSize: fs(16), lineHeight: fs(22) }}>{msg.text}</Text>
        <View style={{ flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center', marginTop: 3 }}>
          <Text style={{ fontSize: fs(11.5), color: c.meta }}>{msg.time}</Text>
          {out && (
            <Ionicons name={msg.read ? 'checkmark-done' : 'checkmark'} size={fs(16)} color={c.tick} style={{ marginLeft: 4 }} />
          )}
        </View>
      </View>
    </View>
  );
}