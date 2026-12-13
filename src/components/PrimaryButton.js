import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useApp } from '../context/AppContext';

export default function PrimaryButton({ label, onPress, disabled, style }) {
  const { c } = useApp();
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={onPress}
      style={[
        {
          backgroundColor: disabled ? c.badgeMuted : c.accent, height: 50, borderRadius: 12,
          alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch',
        },
        style,
      ]}
    >
      <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 }}>
        {label.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
}