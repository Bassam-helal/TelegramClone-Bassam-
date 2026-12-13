import React from 'react';
import { View, Text, SectionList } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import ContactRow from '../components/ContactRow';
import SettingsRow from '../components/SettingsRow';
import { groupByLetter } from '../utils';

// Screen 7: New Group, New Channel and contact list (opened from the compose button).
export default function NewMessageScreen({ navigation }) {
  const { c, contacts, getOrCreatePrivateChat } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="New Message" onBack={() => navigation.goBack()} />
      <SectionList
        sections={groupByLetter(contacts)}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={
          <View>
            <SettingsRow icon="people" color={c.accent} label="New Group" onPress={() => navigation.navigate('NewGroupMembers')} />
            <SettingsRow icon="megaphone" color={c.accent} label="New Channel" onPress={() => navigation.navigate('NewChannel')} />
            <Text style={{ color: c.sub, backgroundColor: c.bg2, paddingHorizontal: 16, paddingVertical: 6, fontWeight: '600' }}>Contacts</Text>
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={{ color: c.accent, fontWeight: '700', paddingHorizontal: 16, paddingVertical: 4, backgroundColor: c.bg }}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <ContactRow contact={item} onPress={() => navigation.navigate('PrivateChat', { chatId: getOrCreatePrivateChat(item.id) })} />
        )}
      />
    </View>
  );
}