import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import Header, { IconButton } from '../components/Header';
import ChatRow from '../components/ChatRow';
import Avatar from '../components/Avatar';
import { openChat } from '../utils';

function SideDrawer({ visible, onClose, onGo }) {
  const { c, user } = useApp();
  const insets = useSafeAreaInsets();
  const items = [
    { icon: 'people-outline', label: 'New Group', route: 'NewGroupMembers' },
    { icon: 'megaphone-outline', label: 'New Channel', route: 'NewChannel' },
    { icon: 'person-outline', label: 'Contacts', route: 'Contacts' },
    { icon: 'settings-outline', label: 'Settings', route: 'Settings' },
  ];
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <View style={{ width: 290, backgroundColor: c.bg }}>
          <View style={{ backgroundColor: c.header, paddingTop: insets.top + 20, padding: 18 }}>
            <Avatar name={user.name} color={user.color} size={64} />
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 12 }}>{user.name}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>{user.phone}</Text>
          </View>
          {items.map((it) => (
            <TouchableOpacity key={it.label} onPress={() => onGo(it.route)} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 15 }}>
              <Ionicons name={it.icon} size={24} color={c.sub} style={{ width: 40 }} />
              <Text style={{ color: c.text, fontSize: 16, fontWeight: '500' }}>{it.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableWithoutFeedback onPress={onClose}>
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' }} />
        </TouchableWithoutFeedback>
      </View>
    </Modal>
  );
}

// Screen 4: chat list with pinned, unread and muted examples + search/contacts/settings/compose.
export default function ChatListScreen({ navigation }) {
  const { c, chats } = useApp();
  const insets = useSafeAreaInsets();
  const [drawer, setDrawer] = useState(false);
  const data = [...chats].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header
        title="Telegram"
        left={<IconButton name="menu" onPress={() => setDrawer(true)} />}
        right={<IconButton name="search" onPress={() => navigation.navigate('Search')} />}
      />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <ChatRow chat={item} onPress={() => openChat(navigation, item)} />}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('NewMessage')}
        style={{ position: 'absolute', right: 18, bottom: 18 + insets.bottom, width: 58, height: 58, borderRadius: 29, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center', elevation: 6 }}
      >
        <Ionicons name="pencil" size={26} color="#fff" />
      </TouchableOpacity>
      <SideDrawer
        visible={drawer}
        onClose={() => setDrawer(false)}
        onGo={(route) => { setDrawer(false); navigation.navigate(route); }}
      />
    </View>
  );
}