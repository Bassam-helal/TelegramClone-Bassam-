import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from './Avatar';
import { useApp } from '../context/AppContext';

// A contact line. Pass `selected` (true/false) to show a selection circle.
export default function ContactRow({ contact, onPress, selected, right, subtitle }) {
  const { c, fs } = useApp();
  const status = subtitle || contact.status;
  return (
    <TouchableOpacity activeOpacity={0.6} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8 }}>
      {selected !== undefined && (
        <Ionicons
          name={selected ? 'checkmark-circle' : 'ellipse-outline'}
          size={26}
          color={selected ? c.accent : c.sub}
          style={{ marginRight: 12 }}
        />
      )}
      <Avatar name={contact.name} color={contact.color} size={46} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text numberOfLines={1} style={{ color: c.text, fontSize: fs(16), fontWeight: '600' }}>{contact.name}</Text>
        <Text numberOfLines={1} style={{ color: status === 'online' ? c.accent : c.sub, fontSize: fs(13), marginTop: 1 }}>{status}</Text>
      </View>
      {right}
    </TouchableOpacity>
  );
}