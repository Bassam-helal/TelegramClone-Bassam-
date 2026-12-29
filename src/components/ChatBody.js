import React, { useRef } from 'react';
import { View, Text, FlatList, KeyboardAvoidingView } from 'react-native';
import MessageBubble from './MessageBubble';
import MessageComposer from './MessageComposer';
import { useApp } from '../context/AppContext';

// Message list + composer shared by the private chat and group chat screens.
export default function ChatBody({ chatId, isGroup }) {
  const { c, fs, messages, sendMessage } = useApp();
  const list = messages[chatId] || [];
  const ref = useRef(null);

  const renderItem = ({ item }) => {
    if (item.kind === 'date' || item.kind === 'service') {
      return (
        <View style={{ alignItems: 'center', marginVertical: 8 }}>
          <Text style={{ color: '#fff', backgroundColor: 'rgba(0,0,0,0.3)', fontSize: fs(13), paddingHorizontal: 12, paddingVertical: 3, borderRadius: 12, overflow: 'hidden' }}>
            {item.kind === 'date' ? item.label : item.text}
          </Text>
        </View>
      );
    }
    return <MessageBubble msg={item} isGroup={isGroup} />;
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: c.chatBg }} behavior="padding">
      <FlatList
        ref={ref}
        data={list}
        keyExtractor={(m) => m.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 8 }}
        onContentSizeChange={() => ref.current && ref.current.scrollToEnd({ animated: true })}
      />
      <MessageComposer onSend={(t) => sendMessage(chatId, t)} />
    </KeyboardAvoidingView>
  );
}



