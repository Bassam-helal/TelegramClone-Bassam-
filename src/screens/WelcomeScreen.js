import React from 'react';
import { View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import PrimaryButton from '../components/PrimaryButton';

// Screen 1: logo, intro text and Start Messaging button.
export default function WelcomeScreen({ navigation }) {
  const { c } = useApp();
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <View style={{ width: 150, height: 150, borderRadius: 75, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="paper-plane" size={76} color="#fff" style={{ marginRight: 6, marginTop: 4 }} />
      </View>
      <Text style={{ color: c.text, fontSize: 30, fontWeight: '800', marginTop: 28 }}>Telegram</Text>
      <Text style={{ color: c.sub, fontSize: 16, textAlign: 'center', marginTop: 12, lineHeight: 23 }}>
        The world's fastest messaging app. It is free and secure.
      </Text>
      <PrimaryButton label="Start Messaging" onPress={() => navigation.navigate('PhoneNumber')} style={{ marginTop: 48 }} />
    </View>
  );
}