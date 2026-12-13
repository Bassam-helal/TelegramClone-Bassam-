import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useApp } from '../context/AppContext';
import Header, { IconButton } from '../components/Header';
import Avatar from '../components/Avatar';
import ChatBody from '../components/ChatBody';

// Screen 12: group conversation. Header tap opens group information.
export default function GroupChatScreen({ navigation, route }) {
  const { c, getChat, markRead } = useApp();
  const chat = getChat(route.params.chatId);

  useEffect(() => {
    if (chat) markRead(chat.id);
  }, [route.params.chatId]); // eslint-disable-line

  if (!chat) return <View style={{ flex: 1, backgroundColor: c.bg }} />;
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header
        onBack={() => navigation.goBack()}
        avatar={<Avatar name={chat.name} color={chat.color} size={40} />}
        title={chat.name}
        subtitle={chat.members.length + ' members'}
        onPress={() => navigation.navigate('GroupInfo', { chatId: chat.id })}
        right={<IconButton name="ellipsis-vertical" />}
      />
      <ChatBody chatId={chat.id} isGroup />
    </View>
  );
}