import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import { photos, files, links } from '../data/media';

const TABS = ['Media', 'Files', 'Links'];

// Screen 10: three tabs (Media grid, Files list, Links previews).
export default function SharedMediaScreen({ navigation, route }) {
  const { c, fs, getChat, chatTitle } = useApp();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState('Media');
  const chat = getChat(route.params.chatId);
  const size = (width - 4) / 3;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <Header title="Shared Media" subtitle={chat ? chatTitle(chat) : ''} onBack={() => navigation.goBack()} />
      <View style={{ flexDirection: 'row', backgroundColor: c.header }}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} onPress={() => setTab(t)} style={{ flex: 1, alignItems: 'center', paddingVertical: 12, borderBottomWidth: 3, borderBottomColor: tab === t ? '#fff' : 'transparent' }}>
            <Text style={{ color: tab === t ? '#fff' : 'rgba(255,255,255,0.65)', fontWeight: '700' }}>{t.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {tab === 'Media' && (
        <FlatList
          key="grid"
          data={photos}
          numColumns={3}
          keyExtractor={(p) => p.id}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => navigation.navigate('MediaViewer', { index })} style={{ marginRight: index % 3 === 2 ? 0 : 2, marginBottom: 2 }}>
              <Image source={item.source} style={{ width: size, height: size }} />
            </TouchableOpacity>
          )}
        />
      )}

      {tab === 'Files' && (
        <FlatList
          key="files"
          data={files}
          keyExtractor={(f) => f.id}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 14 }}>
              <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: item.color, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={item.icon} size={24} color="#fff" />
              </View>
              <View style={{ marginLeft: 14, flex: 1 }}>
                <Text numberOfLines={1} style={{ color: c.text, fontSize: fs(16), fontWeight: '600' }}>{item.name}</Text>
                <Text style={{ color: c.sub, fontSize: fs(13), marginTop: 2 }}>{item.size} · {item.date}</Text>
              </View>
            </View>
          )}
        />
      )}

      {tab === 'Links' && (
        <FlatList
          key="links"
          data={links}
          keyExtractor={(l) => l.id}
          renderItem={({ item }) => (
            <View style={{ flexDirection: 'row', padding: 14 }}>
              <View style={{ width: 4, backgroundColor: c.accent, borderRadius: 2, marginRight: 12 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ color: c.accent, fontSize: fs(13), fontWeight: '600' }}>{item.site}</Text>
                <Text style={{ color: c.text, fontSize: fs(16), fontWeight: '700', marginTop: 2 }}>{item.title}</Text>
                <Text style={{ color: c.sub, fontSize: fs(14), marginTop: 2 }}>{item.desc}</Text>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}