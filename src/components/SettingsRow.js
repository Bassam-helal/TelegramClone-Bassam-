import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';

export function SectionTitle({ title }) {
  const { c } = useApp();
  return (
    <Text style={{ color: c.accent, fontSize: 14, fontWeight: '700', paddingHorizontal: 16, paddingTop: 14, paddingBottom: 6, backgroundColor: c.bg }}>
      {title}
    </Text>
  );
}

// Icon + label (+ optional value) row used in Settings and info screens.
export default function SettingsRow({ icon, label, value, onPress, danger, right, color }) {
  const { c, fs } = useApp();
  return (
    <TouchableOpacity activeOpacity={onPress ? 0.6 : 1} onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: c.bg }}>
      {icon && <Ionicons name={icon} size={24} color={danger ? c.danger : color || c.sub} style={{ width: 36 }} />}
      <View style={{ flex: 1 }}>
        <Text style={{ color: danger ? c.danger : c.text, fontSize: fs(16) }}>{label}</Text>
        {value ? <Text style={{ color: c.sub, fontSize: fs(13), marginTop: 2 }}>{value}</Text> : null}
      </View>
      {right}
    </TouchableOpacity>
  );
}