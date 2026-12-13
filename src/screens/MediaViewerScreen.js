import React, { useRef, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useApp } from '../context/AppContext';
import { photos } from '../data/media';

// Screen 11: full-size image with sender, date, caption; swipe or use arrows to move.
export default function MediaViewerScreen({ navigation, route }) {
  const { getContact } = useApp();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [cur, setCur] = useState(route.params.index || 0);
  const ref = useRef(null);
  const photo = photos[cur];
  const sender = getContact(photo.from);

  const go = (i) => {
    if (i < 0 || i >= photos.length) return;
    ref.current && ref.current.scrollToIndex({ index: i, animated: true });
    setCur(i);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <StatusBar style="light" />
      <FlatList
        ref={ref}
        data={photos}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        initialScrollIndex={cur}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        keyExtractor={(p) => p.id}
        onMomentumScrollEnd={(e) => setCur(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, justifyContent: 'center' }}>
            <Image source={item.source} style={{ width, height: width * 1.1 }} resizeMode="contain" />
          </View>
        )}
      />

      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingTop: insets.top, backgroundColor: 'rgba(0,0,0,0.45)', flexDirection: 'row', alignItems: 'center', paddingBottom: 8 }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>{sender.name}</Text>
          <Text style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>{photo.date}</Text>
        </View>
        <Text style={{ color: '#fff', marginRight: 16 }}>{cur + 1} of {photos.length}</Text>
      </View>

      {[{ side: 'left', icon: 'chevron-back', to: cur - 1 }, { side: 'right', icon: 'chevron-forward', to: cur + 1 }].map((b) => (
        <TouchableOpacity key={b.side} onPress={() => go(b.to)} style={{ position: 'absolute', [b.side]: 8, top: '45%', width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center', opacity: b.to < 0 || b.to >= photos.length ? 0.3 : 1 }}>
          <Ionicons name={b.icon} size={26} color="#fff" />
        </TouchableOpacity>
      ))}

      {photo.caption ? (
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 16 + insets.bottom, backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <Text style={{ color: '#fff', fontSize: 16 }}>{photo.caption}</Text>
        </View>
      ) : null}
    </View>
  );
}