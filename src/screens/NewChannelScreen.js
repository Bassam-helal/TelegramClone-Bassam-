import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import PrimaryButton from '../components/PrimaryButton';

// Screen 18: channel image placeholder, name, description, Create Channel.
export default function NewChannelScreen({ navigation }) {
  const { c, createChannel } = useApp();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const create = () => {
    const id = createChannel(name.trim(), desc.trim());
    navigation.reset({ index: 1, routes: [{ name: 'ChatList' }, { name: 'ChannelFeed', params: { chatId: id } }] });
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="New Channel" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <View style={{ alignItems: 'center', marginVertical: 12 }}>
          <Avatar name="" icon="camera" color={c.accent} size={96} />
        </View>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Channel name"
          placeholderTextColor={c.sub}
          maxLength={40}
          style={{ color: c.text, fontSize: 18, borderBottomWidth: 2, borderBottomColor: c.accent, height: 52 }}
        />
        <TextInput
          value={desc}
          onChangeText={setDesc}
          placeholder="Description (optional)"
          placeholderTextColor={c.sub}
          multiline
          style={{ color: c.text, fontSize: 16, borderBottomWidth: 1, borderBottomColor: c.border, minHeight: 64, marginTop: 14, textAlignVertical: 'top' }}
        />
        <Text style={{ color: c.sub, fontSize: 13, marginTop: 10, marginBottom: 24 }}>
          You can provide an optional description for your channel.
        </Text>
        <PrimaryButton label="Create Channel" disabled={!name.trim()} onPress={create} />
      </ScrollView>
    </View>
  );
}