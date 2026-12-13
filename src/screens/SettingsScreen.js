import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import SettingsRow, { SectionTitle } from '../components/SettingsRow';

// Screen 19: profile card + labelled sections. Chat Appearance opens screen 20.
export default function SettingsScreen({ navigation }) {
  const { c, fs, user } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg2 }}>
      <Header title="Settings" onBack={() => navigation.goBack()} />
      <ScrollView>
        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: c.bg, padding: 18 }}>
          <Avatar name={user.name} color={user.color} size={72} />
          <View style={{ marginLeft: 16, flex: 1 }}>
            <Text style={{ color: c.text, fontSize: fs(20), fontWeight: '700' }}>{user.name}</Text>
            <Text style={{ color: c.sub, fontSize: fs(14), marginTop: 3 }}>{user.phone}</Text>
            <Text style={{ color: c.accent, fontSize: fs(14), marginTop: 1 }}>{user.username}</Text>
          </View>
        </View>

        <View style={{ marginTop: 10 }}>
          <SectionTitle title="Account" />
          <SettingsRow icon="call-outline" label={user.phone} value="Tap to change phone number" />
          <SettingsRow icon="at" label={user.username} value="Username" />
          <SettingsRow icon="information-circle-outline" label={user.bio} value="Bio" />
        </View>

        <View style={{ marginTop: 10 }}>
          <SectionTitle title="Settings" />
          <SettingsRow icon="color-palette-outline" label="Chat Appearance" value="Theme, accent color, text size" onPress={() => navigation.navigate('ChatAppearance')} />
          <SettingsRow icon="notifications-outline" label="Notifications and Sounds" />
          <SettingsRow icon="lock-closed-outline" label="Privacy and Security" />
          <SettingsRow icon="cloud-download-outline" label="Data and Storage" />
          <SettingsRow icon="language-outline" label="Language" value="English" />
        </View>

        <View style={{ marginTop: 10 }}>
          <SectionTitle title="Help" />
          <SettingsRow icon="chatbubble-ellipses-outline" label="Ask a Question" />
          <SettingsRow icon="help-circle-outline" label="Telegram FAQ" />
        </View>

        <View style={{ marginTop: 10, marginBottom: 30 }}>
          <SettingsRow icon="log-out-outline" danger label="Log Out" onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] })} />
        </View>
      </ScrollView>
    </View>
  );
}