import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, FlatList, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { countries } from '../data/countries';
import PrimaryButton from '../components/PrimaryButton';

// Screen 2: country selector, dialing code (updates with the country) and phone number.
export default function PhoneNumberScreen({ navigation }) {
  const { c } = useApp();
  const insets = useSafeAreaInsets();
  const [country, setCountry] = useState(countries[0]);
  const [number, setNumber] = useState('');
  const [open, setOpen] = useState(false);
  const valid = number.replace(/\D/g, '').length >= 6;

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={{ padding: 24 }} keyboardShouldPersistTaps="handled">
        <Text style={{ color: c.text, fontSize: 26, fontWeight: '800', textAlign: 'center', marginTop: 24 }}>Your Phone</Text>
        <Text style={{ color: c.sub, fontSize: 15, textAlign: 'center', marginTop: 10, marginBottom: 28 }}>
          Please confirm your country code and enter your phone number.
        </Text>

        <TouchableOpacity onPress={() => setOpen(true)} style={{ flexDirection: 'row', alignItems: 'center', height: 54, borderBottomWidth: 1, borderBottomColor: c.border }}>
          <Text style={{ fontSize: 22, marginRight: 10 }}>{country.flag}</Text>
          <Text style={{ flex: 1, color: c.text, fontSize: 17 }}>{country.name}</Text>
          <Ionicons name="chevron-down" size={20} color={c.sub} />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
          <View style={{ width: 80, height: 54, justifyContent: 'center', borderBottomWidth: 2, borderBottomColor: c.accent }}>
            <Text style={{ color: c.text, fontSize: 18 }}>+ {country.code}</Text>
          </View>
          <TextInput
            value={number}
            onChangeText={(t) => setNumber(t.replace(/[^0-9 ]/g, ''))}
            placeholder="Phone number"
            placeholderTextColor={c.sub}
            keyboardType="phone-pad"
            maxLength={15}
            style={{ flex: 1, height: 54, marginLeft: 16, color: c.text, fontSize: 18, borderBottomWidth: 2, borderBottomColor: c.accent }}
          />
        </View>

        <TouchableOpacity onPress={() => setNumber('555 010 4477')} style={{ marginTop: 16, alignSelf: 'center' }}>
          <Text style={{ color: c.accent, fontSize: 15 }}>Use sample number</Text>
        </TouchableOpacity>

        <PrimaryButton
          label="Continue"
          disabled={!valid}
          style={{ marginTop: 36 }}
          onPress={() => navigation.navigate('VerificationCode', { phone: '+' + country.code + ' ' + number.trim() })}
        />
      </ScrollView>

      <Modal visible={open} animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
          <Text style={{ color: c.text, fontSize: 20, fontWeight: '700', padding: 16 }}>Choose a country</Text>
          <FlatList
            data={countries}
            keyExtractor={(x) => x.name}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => { setCountry(item); setOpen(false); }}
                style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14 }}
              >
                <Text style={{ fontSize: 24, marginRight: 14 }}>{item.flag}</Text>
                <Text style={{ flex: 1, color: c.text, fontSize: 16 }}>{item.name}</Text>
                <Text style={{ color: c.sub, fontSize: 16 }}>+{item.code}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
}