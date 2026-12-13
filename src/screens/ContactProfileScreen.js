import React from 'react';
import { View, Text, ScrollView, Switch } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import SettingsRow from '../components/SettingsRow';
import PrimaryButton from '../components/PrimaryButton';
import { photos } from '../data/media';

// Screen 9: contact photo, name, status, username, notifications, actions.
export default function ContactProfileScreen({ navigation, route }) {
  const { c, fs, getContact, getChat, getOrCreatePrivateChat, toggleMute } = useApp();
  const { contactId, fromChat } = route.params;
  const contact = getContact(contactId);
  const chat = getChat('p-' + contactId);

  const backToChat = () => {
    if (fromChat) navigation.goBack();
    else navigation.navigate('PrivateChat', { chatId: getOrCreatePrivateChat(contactId) });
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg2 }}>
      <Header title="Profile" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ alignItems: 'center', backgroundColor: c.bg, paddingVertical: 24 }}>
          <Avatar name={contact.name} color={contact.color} size={110} />
          <Text style={{ color: c.text, fontSize: fs(22), fontWeight: '700', marginTop: 14 }}>{contact.name}</Text>
          <Text style={{ color: contact.status === 'online' ? c.accent : c.sub, fontSize: fs(14), marginTop: 4 }}>{contact.status}</Text>
        </View>

        <View style={{ marginTop: 10 }}>
          <SettingsRow icon="call-outline" label={contact.phone} value="Mobile" />
          <SettingsRow icon="at" label={contact.username} value="Username" />
          <SettingsRow
            icon="notifications-outline"
            label="Notifications"
            value={chat && chat.muted ? 'Off' : 'On'}
            right={
              <Switch
                value={!(chat && chat.muted)}
                onValueChange={() => toggleMute(getOrCreatePrivateChat(contactId))}
                trackColor={{ true: c.accent }}
              />
            }
          />
        </View>

        <View style={{ marginTop: 10 }}>
          <SettingsRow
            icon="images-outline"
            label="Shared media"
            value={photos.length + ' photos'}
            onPress={() => navigation.navigate('SharedMedia', { chatId: getOrCreatePrivateChat(contactId) })}
          />
        </View>

        <View style={{ padding: 16 }}>
          <PrimaryButton label="Send Message" onPress={backToChat} />
        </View>
      </ScrollView>
    </View>
  );
}