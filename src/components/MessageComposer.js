import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export default function MessageComposer({ onSend }) {
  const { c } = useApp();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');
  const send = () => {
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', backgroundColor: c.composer, paddingHorizontal: 6, paddingTop: 6, paddingBottom: 6 + insets.bottom }}>
      <View style={{ width: 40, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="happy-outline" size={26} color={c.sub} />
      </View>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message"
        placeholderTextColor={c.sub}
        multiline
        style={{ flex: 1, maxHeight: 120, minHeight: 44, color: c.text, fontSize: 16, paddingVertical: 10 }}
      />
      <View style={{ width: 40, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="attach" size={26} color={c.sub} />
      </View>
      <TouchableOpacity onPress={send} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={text.trim() ? 'send' : 'mic-outline'} size={26} color={text.trim() ? c.accent : c.sub} />
      </TouchableOpacity>
    </View>
  );
}