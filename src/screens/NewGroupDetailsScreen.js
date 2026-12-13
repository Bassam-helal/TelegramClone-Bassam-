import React, { useState } from 'react';
import { View, TextInput, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import ContactRow from '../components/ContactRow';
import PrimaryButton from '../components/PrimaryButton';
import { SectionTitle } from '../components/SettingsRow';

// Screen 15: group photo placeholder, name field, members summary, Create.
export default function NewGroupDetailsScreen({ navigation, route }) {
  const { c, getContact, createGroup } = useApp();
  const members = route.params.members;
  const [name, setName] = useState('');

  const create = () => {
    const id = createGroup(name.trim(), members);
    navigation.reset({ index: 1, routes: [{ name: 'ChatList' }, { name: 'GroupChat', params: { chatId: id } }] });
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="New Group" subtitle="Enter group name" onBack={() => navigation.goBack()} />
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
          <Avatar name="" icon="camera" color={c.accent} size={64} />
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Group name"
            placeholderTextColor={c.sub}
            maxLength={40}
            style={{ flex: 1, marginLeft: 16, color: c.text, fontSize: 18, borderBottomWidth: 2, borderBottomColor: c.accent, height: 48 }}
          />
        </View>
        <SectionTitle title={members.length + (members.length === 1 ? ' member' : ' members')} />
        {members.map((id) => (
          <ContactRow key={id} contact={getContact(id)} />
        ))}
      </ScrollView>
      <View style={{ padding: 16 }}>
        <PrimaryButton label="Create" disabled={!name.trim()} onPress={create} />
      </View>
    </View>
  );
}