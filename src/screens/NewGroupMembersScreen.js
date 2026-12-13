import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Avatar from '../components/Avatar';
import ContactRow from '../components/ContactRow';
import PrimaryButton from '../components/PrimaryButton';

// Screen 14: searchable contact list with selection; Next enabled when 1+ selected.
export default function NewGroupMembersScreen({ navigation }) {
  const { c, contacts } = useApp();
  const [selected, setSelected] = useState([]);
  const [q, setQ] = useState('');
  const list = contacts.filter((x) => x.name.toLowerCase().includes(q.trim().toLowerCase()));
  const toggle = (id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header
        title="New Group"
        subtitle={selected.length + (selected.length === 1 ? ' member' : ' members') + ' selected'}
        onBack={() => navigation.goBack()}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, backgroundColor: c.bg2, height: 46 }}>
        <Ionicons name="search" size={20} color={c.sub} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Who would you like to add?"
          placeholderTextColor={c.sub}
          style={{ flex: 1, marginLeft: 10, color: c.text, fontSize: 16 }}
        />
      </View>
      {selected.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, paddingVertical: 8 }} contentContainerStyle={{ paddingHorizontal: 12 }}>
          {selected.map((id) => {
            const p = contacts.find((x) => x.id === id);
            return (
              <View key={id} style={{ alignItems: 'center', marginRight: 12, width: 56 }}>
                <Avatar name={p.name} color={p.color} size={44} />
                <Text numberOfLines={1} style={{ color: c.text, fontSize: 12, marginTop: 3 }}>{p.name.split(' ')[0]}</Text>
              </View>
            );
          })}
        </ScrollView>
      )}
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ContactRow contact={item} selected={selected.includes(item.id)} onPress={() => toggle(item.id)} />
        )}
      />
      <View style={{ padding: 16, backgroundColor: c.bg }}>
        <PrimaryButton
          label={'Next' + (selected.length ? ' (' + selected.length + ')' : '')}
          disabled={selected.length === 0}
          onPress={() => navigation.navigate('NewGroupDetails', { members: selected })}
        />
      </View>
    </View>
  );
}