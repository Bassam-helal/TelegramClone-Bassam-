import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export const DEMO_CODE = '12345';

// Screen 3: shows the phone number, 5 code boxes, and an option to edit the number.
export default function VerificationCodeScreen({ navigation, route }) {
  const { c, user, setUser } = useApp();
  const insets = useSafeAreaInsets();
  const phone = route.params.phone;
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const onChange = (t) => {
    const v = t.replace(/\D/g, '').slice(0, 5);
    setCode(v);
    setError(false);
    if (v.length === 5) {
      if (v === DEMO_CODE) {
        setUser({ ...user, phone });
        navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
      } else {
        setError(true);
        setTimeout(() => setCode(''), 600);
      }
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top, padding: 24 }}>
      <StatusBar style={c.dark ? 'light' : 'dark'} />
      <Text style={{ color: c.text, fontSize: 26, fontWeight: '800', textAlign: 'center', marginTop: 40 }}>{phone}</Text>
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ alignSelf: 'center', marginTop: 8 }}>
        <Text style={{ color: c.accent, fontSize: 15 }}>Wrong number? Edit</Text>
      </TouchableOpacity>
      <Text style={{ color: c.sub, fontSize: 15, textAlign: 'center', marginTop: 20, lineHeight: 22 }}>
        We have sent you a code. Enter it below.{'\n'}Demo code: {DEMO_CODE}
      </Text>

      <View style={{ height: 60, marginTop: 36 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <View
              key={i}
              style={{
                width: 48, height: 58, marginHorizontal: 5, borderRadius: 10, borderWidth: 2,
                borderColor: error ? c.danger : code.length === i ? c.accent : c.border,
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Text style={{ color: c.text, fontSize: 26, fontWeight: '700' }}>{code[i] || ''}</Text>
            </View>
          ))}
        </View>
        {/* Invisible input on top of the boxes captures the digits. */}
        <TextInput
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={5}
          autoFocus
          caretHidden
          style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, opacity: 0 }}
        />
      </View>
      {error && <Text style={{ color: c.danger, textAlign: 'center', marginTop: 16 }}>Invalid code. Try again.</Text>}
    </View>
  );
}