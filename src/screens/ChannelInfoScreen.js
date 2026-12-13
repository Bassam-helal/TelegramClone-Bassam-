import React from 'react';
import { View, Text, ScrollView, Switch } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import SettingsRow from '../components/SettingsRow';
import PrimaryButton from '../components/PrimaryButton';

// Screen 17: channel image, name, description, public link, subscribers, notifications.
export default function ChannelInfoScreen({ navigation, route }) {
  const { c, fs, getChat, toggleMute } = useApp();
  const chat = getChat(route.params.chatId);
  if (!chat) return <View style={{ flex: 1, backgroundColor: c.bg }} />;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg2 }}>
      <Header title="Channel Info" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ alignItems: 'center', backgroundColor: c.bg, paddingVertical: 24 }}>
          <Avatar name={chat.name} color={chat.color} size={110} />
          <Text style={{ color: c.text, fontSize: fs(22), fontWeight: '700', marginTop: 14 }}>{chat.name}</Text>
          <Text style={{ color: c.sub, fontSize: fs(14), marginTop: 4 }}>{chat.subscribers.toLocaleString('en-US')} subscribers</Text>
        </View>
        <View style={{ marginTop: 10 }}>
          <SettingsRow icon="information-circle-outline" label={chat.description} value="Description" />
          <SettingsRow icon="link-outline" label={chat.link} value="Link" />
          <SettingsRow
            icon="notifications-outline"
            label="Notifications"
            value={chat.muted ? 'Off' : 'On'}
            right={<Switch value={!chat.muted} onValueChange={() => toggleMute(chat.id)} trackColor={{ true: c.accent }} />}
          />
        </View>
        <View style={{ padding: 16 }}>
          <PrimaryButton label="Back to Feed" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </View>
  );
}