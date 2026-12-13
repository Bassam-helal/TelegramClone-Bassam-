import React from 'react';
import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Round avatar: coloured circle with initials (or an icon for placeholders).
export default function Avatar({ name = '?', color = '#65AADD', size = 48, icon }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2, backgroundColor: color,
        alignItems: 'center', justifyContent: 'center',
      }}
    >
      {icon ? (
        <Ionicons name={icon} size={size * 0.46} color="#fff" />
      ) : (
        <Text style={{ color: '#fff', fontWeight: '600', fontSize: size * 0.38 }}>{initials}</Text>
      )}
    </View>
  );
}