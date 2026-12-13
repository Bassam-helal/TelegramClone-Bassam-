import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export function IconButton({ name, onPress, color = '#fff', size = 24 }) {
  return (
    <TouchableOpacity onPress={onPress} hitSlop={8} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={name} size={size} color={color} />
    </TouchableOpacity>
  );
}

// Top app bar. Tapping the title/avatar area calls onPress (e.g. open profile).
export default function Header({ title, subtitle, onBack, left, right, avatar, onPress, center }) {
  const { c } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ backgroundColor: c.header, paddingTop: insets.top }}>
      <StatusBar style="light" />
      <View style={{ height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4 }}>
        {left ? left : onBack ? <IconButton name="arrow-back" onPress={onBack} /> : <View style={{ width: 12 }} />}
        {center ? (
          <View style={{ flex: 1 }}>{center}</View>
        ) : (
          <TouchableOpacity
            activeOpacity={onPress ? 0.6 : 1}
            disabled={!onPress}
            onPress={onPress}
            style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
          >
            {avatar}
            <View style={{ marginLeft: avatar ? 10 : 6, flex: 1 }}>
              <Text numberOfLines={1} style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>{title}</Text>
              {subtitle ? (
                <Text numberOfLines={1} style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>{subtitle}</Text>
              ) : null}
            </View>
          </TouchableOpacity>
        )}
        {right}
      </View>
    </View>
  );
}