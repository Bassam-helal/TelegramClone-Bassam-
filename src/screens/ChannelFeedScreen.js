import React, { useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import Header, { IconButton } from '../components/Header';
import Avatar from '../components/Avatar';
import ChannelPost from '../components/ChannelPost';

// Screen 16: channel posts (text + image), views, reactions. Header tap opens channel info.
export default function ChannelFeedScreen({ navigation, route }) {
  const { c, getChat, toggleMute, markRead } = useApp();
  const insets = useSafeAreaInsets();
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
        subtitle={chat.subscribers.toLocaleString('en-US') + ' subscribers'}
        onPress={() => navigation.navigate('ChannelInfo', { chatId: chat.id })}
        right={<IconButton name="ellipsis-vertical" />}
      />
      <FlatList
        style={{ backgroundColor: c.chatBg }}
        data={chat.posts}
        keyExtractor={(p) => p.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => <ChannelPost post={item} channelName={chat.name} />}
      />
      <TouchableOpacity
        onPress={() => toggleMute(chat.id)}
        style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: c.composer, paddingTop: 13, paddingBottom: 13 + insets.bottom }}
      >
        <Ionicons name={chat.muted ? 'notifications-outline' : 'notifications-off-outline'} size={20} color={c.accent} />
        <Text style={{ color: c.accent, fontWeight: '700', marginLeft: 8, fontSize: 15 }}>{chat.muted ? 'UNMUTE' : 'MUTE'}</Text>
      </TouchableOpacity>
    </View>
  );
}