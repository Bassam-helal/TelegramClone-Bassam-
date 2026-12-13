import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import MessageBubble from '../components/MessageBubble';
import { SectionTitle } from '../components/SettingsRow';
import { ACCENTS, TEXT_SCALES } from '../theme/theme';

// Slider with one stop per text-size step (tap or drag).
function SizeSlider({ value, onChange, c }) {
  const [w, setW] = useState(0);
  const idx = TEXT_SCALES.indexOf(value);
  const last = TEXT_SCALES.length - 1;
  const pick = (x) => {
    if (!w) return;
    const r = Math.min(1, Math.max(0, x / w));
    onChange(TEXT_SCALES[Math.round(r * last)]);
  };
  return (
    <View
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => true}
      onResponderGrant={(e) => pick(e.nativeEvent.locationX)}
      onResponderMove={(e) => pick(e.nativeEvent.locationX)}
      style={{ height: 48, justifyContent: 'center' }}
    >
      <View pointerEvents="none" style={{ height: 4, borderRadius: 2, backgroundColor: c.border }}>
        <View style={{ width: (idx / last) * 100 + '%', height: 4, borderRadius: 2, backgroundColor: c.accent }} />
      </View>
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}>
        {TEXT_SCALES.map((_, i) => (
          <View key={i} style={{ position: 'absolute', left: (i / last) * 100 + '%', top: 21, width: 6, height: 6, marginLeft: -3, borderRadius: 3, backgroundColor: i <= idx ? c.accent : c.sub }} />
        ))}
        <View style={{ position: 'absolute', left: (idx / last) * 100 + '%', top: 12, width: 24, height: 24, marginLeft: -12, borderRadius: 12, backgroundColor: c.accent, elevation: 3 }} />
      </View>
    </View>
  );
}

// Screen 20: theme, accent colour, text size + live preview.
export default function ChatAppearanceScreen({ navigation }) {
  const { c, fs, dark, accent, textScale, setDark, setAccent, setTextScale } = useApp();

  const previewMessages = [
    { id: 'pv1', from: 'u1', text: 'Hi! How do I look in this theme?', time: '10:30', read: true },
    { id: 'pv2', from: 'me', text: 'Great! Try changing the accent colour.', time: '10:31', read: true },
    { id: 'pv3', from: 'u1', text: 'And the text size 😄', time: '10:32', read: true },
  ];

  const ThemeCard = ({ label, isDark }) => {
    const active = dark === isDark;
    return (
      <TouchableOpacity onPress={() => setDark(isDark)} style={{ flex: 1, marginHorizontal: 6, padding: 12, borderRadius: 12, borderWidth: 2, borderColor: active ? c.accent : c.border, alignItems: 'center', backgroundColor: isDark ? '#17212B' : '#FFFFFF' }}>
        <Ionicons name={isDark ? 'moon' : 'sunny'} size={28} color={isDark ? '#FFFFFF' : '#F5A623'} />
        <Text style={{ marginTop: 6, fontWeight: '700', color: isDark ? '#FFFFFF' : '#000000' }}>{label}</Text>
        {active && <Ionicons name="checkmark-circle" size={20} color={c.accent} style={{ marginTop: 4 }} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg2 }}>
      <Header title="Chat Appearance" onBack={() => navigation.goBack()} />
      <ScrollView>
        <Text style={{ color: c.sub, fontSize: 13, fontWeight: '700', padding: 16, paddingBottom: 6 }}>PREVIEW</Text>
        <View style={{ backgroundColor: c.chatBg, paddingVertical: 10 }}>
          {previewMessages.map((m) => (
            <MessageBubble key={m.id} msg={m} isGroup={false} />
          ))}
        </View>

        <View style={{ backgroundColor: c.bg, marginTop: 12 }}>
          <SectionTitle title="Theme" />
          <View style={{ flexDirection: 'row', paddingHorizontal: 10, paddingBottom: 14 }}>
            <ThemeCard label="Light" isDark={false} />
            <ThemeCard label="Dark" isDark />
          </View>
        </View>

        <View style={{ backgroundColor: c.bg, marginTop: 10 }}>
          <SectionTitle title="Accent color" />
          <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 10, paddingBottom: 16 }}>
            {ACCENTS.map((a) => (
              <TouchableOpacity key={a.color} onPress={() => setAccent(a.color)} style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: a.color, alignItems: 'center', justifyContent: 'center' }}>
                {accent === a.color && <Ionicons name="checkmark" size={24} color="#fff" />}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ backgroundColor: c.bg, marginTop: 10, marginBottom: 30 }}>
          <SectionTitle title="Text size" />
          <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ color: c.sub, fontSize: 12 }}>A</Text>
              <Text style={{ color: c.text, fontSize: fs(14), fontWeight: '600' }}>{Math.round(textScale * 100)}%</Text>
              <Text style={{ color: c.sub, fontSize: 22 }}>A</Text>
            </View>
            <SizeSlider value={textScale} onChange={setTextScale} c={c} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}