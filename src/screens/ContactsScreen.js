import React from 'react';
import { View, Text, SectionList } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import ContactRow from '../components/ContactRow';
import { groupByLetter } from '../utils';

// Screen 6: alphabetical contacts; tapping one opens a private chat.
export default function ContactsScreen({ navigation }) {
  const { c, contacts, getOrCreatePrivateChat } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="Contacts" subtitle={contacts.length + ' contacts'} onBack={() => navigation.goBack()} />
      <SectionList
        sections={groupByLetter(contacts)}
        keyExtractor={(i) => i.id}
        renderSectionHeader={({ section }) => (
          <Text style={{ color: c.accent, fontWeight: '700', backgroundColor: c.bg2, paddingHorizontal: 16, paddingVertical: 5 }}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <ContactRow
            contact={item}
            onPress={() => navigation.navigate('PrivateChat', { chatId: getOrCreatePrivateChat(item.id) })}
          />
        )}
      />
    </View>
  );
}