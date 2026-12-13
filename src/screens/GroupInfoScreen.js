import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import ContactRow from '../components/ContactRow';
import SettingsRow, { SectionTitle } from '../components/SettingsRow';
import { photos } from '../data/media';

// Screen 13: group photo, name, description, member count, member list with admin.
export default function GroupInfoScreen({ navigation, route }) {
  const { c, fs, getChat, getContact } = useApp();
  const chat = getChat(route.params.chatId);
  if (!chat) return <View style={{ flex: 1, backgroundColor: c.bg }} />;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg2 }}>
      <Header title="Group Info" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ alignItems: 'center', backgroundColor: c.bg, paddingVertical: 24 }}>
          <Avatar name={chat.name} color={chat.color} size={110} />
          <Text style={{ color: c.text, fontSize: fs(22), fontWeight: '700', marginTop: 14 }}>{chat.name}</Text>
          <Text style={{ color: c.sub, fontSize: fs(14), marginTop: 4 }}>{chat.members.length} members</Text>
        </View>

        <View style={{ marginTop: 10 }}>
          <SettingsRow icon="information-circle-outline" label={chat.description || 'No description'} value="Description" />
          <SettingsRow
            icon="images-outline"
            label="Shared media"
            value={photos.length + ' photos'}
            onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id })}
          />
        </View>

        <View style={{ marginTop: 10, backgroundColor: c.bg }}>
          <SectionTitle title={chat.members.length + ' members'} />
          {chat.members.map((id) => {
            const m = getContact(id);
            return (
              <ContactRow
                key={id}
                contact={{ ...m, name: id === 'me' ? m.name + ' (You)' : m.name }}
                onPress={id === 'me' ? undefined : () => navigation.navigate('ContactProfile', { contactId: id })}
                right={chat.admin === id ? <Text style={{ color: c.accent, fontSize: 13, fontWeight: '600' }}>admin</Text> : null}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}