import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useApp } from '../context/AppContext';
import Header, { IconButton } from '../components/Header';
import Avatar from '../components/Avatar';
import ChatBody from '../components/ChatBody';

// Screen 8: private chat. Header tap opens the contact profile.
export default function PrivateChatScreen({ navigation, route }) {
  const { c, getChat, getContact, markRead } = useApp();
  const chat = getChat(route.params.chatId);
  const contact = chat ? getContact(chat.contactId) : null;

  useEffect(() => {
    if (chat) markRead(chat.id);
  }, [route.params.chatId]); // eslint-disable-line

  if (!chat) return <View style={{ flex: 1, backgroundColor: c.bg }} />;
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header
        onBack={() => navigation.goBack()}
        avatar={<Avatar name={contact.name} color={contact.color} size={40} />}
        title={contact.name}
        subtitle={contact.status}
        onPress={() => navigation.navigate('ContactProfile', { contactId: contact.id, chatId: chat.id, fromChat: true })}
        right={<IconButton name="call-outline" />}
      />
      <ChatBody chatId={chat.id} isGroup={false} />
    </View>
  );
}