import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

// Broadcast post card: optional image, text, reaction buttons, views and time.
export default function ChannelPost({ post, channelName }) {
  const { c, fs } = useApp();
  const [mine, setMine] = useState(null); // emoji the user reacted with

  return (
    <View style={{ marginHorizontal: 8, marginVertical: 5, backgroundColor: c.bubbleIn, borderRadius: 16, overflow: 'hidden' }}>
      {post.image ? <Image source={post.image} style={{ width: '100%', height: 200 }} resizeMode="cover" /> : null}
      <View style={{ padding: 10 }}>
        <Text style={{ color: c.accent, fontWeight: '700', fontSize: fs(14), marginBottom: 3 }}>{channelName}</Text>
        {post.text ? <Text style={{ color: c.text, fontSize: fs(16) }}>{post.text}</Text> : null}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
          {post.reactions.map((r) => {
            const active = mine === r.emoji;
            return (
              <TouchableOpacity
                key={r.emoji}
                onPress={() => setMine(active ? null : r.emoji)}
                style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14, marginRight: 6, marginBottom: 4, backgroundColor: active ? c.accent : c.bg2 }}
              >
                <Text style={{ fontSize: fs(14) }}>{r.emoji}</Text>
                <Text style={{ marginLeft: 4, fontSize: fs(13), fontWeight: '600', color: active ? '#fff' : c.text }}>{r.count + (active ? 1 : 0)}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ flexDirection: 'row', alignSelf: 'flex-end', alignItems: 'center' }}>
          <Ionicons name="eye-outline" size={14} color={c.meta} />
          <Text style={{ color: c.meta, fontSize: fs(12), marginLeft: 3 }}>{post.views}</Text>
          <Text style={{ color: c.meta, fontSize: fs(12), marginLeft: 10 }}>{post.time}</Text>
        </View>
      </View>
    </View>
  );
}