import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';

import WelcomeScreen from '../screens/WelcomeScreen';
import PhoneNumberScreen from '../screens/PhoneNumberScreen';
import VerificationCodeScreen from '../screens/VerificationCodeScreen';
import ChatListScreen from '../screens/ChatListScreen';
import GlobalSearchScreen from '../screens/GlobalSearchScreen';
import ContactsScreen from '../screens/ContactsScreen';
import NewMessageScreen from '../screens/NewMessageScreen';
import PrivateChatScreen from '../screens/PrivateChatScreen';
import ContactProfileScreen from '../screens/ContactProfileScreen';
import SharedMediaScreen from '../screens/SharedMediaScreen';
import MediaViewerScreen from '../screens/MediaViewerScreen';
import GroupChatScreen from '../screens/GroupChatScreen';
import GroupInfoScreen from '../screens/GroupInfoScreen';
import NewGroupMembersScreen from '../screens/NewGroupMembersScreen';
import NewGroupDetailsScreen from '../screens/NewGroupDetailsScreen';
import ChannelFeedScreen from '../screens/ChannelFeedScreen';
import ChannelInfoScreen from '../screens/ChannelInfoScreen';
import NewChannelScreen from '../screens/NewChannelScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ChatAppearanceScreen from '../screens/ChatAppearanceScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { c, dark } = useApp();
  const base = dark ? DarkTheme : DefaultTheme;
  const theme = { ...base, colors: { ...base.colors, background: c.bg, primary: c.accent } };

  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
        <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="Search" component={GlobalSearchScreen} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="NewMessage" component={NewMessageScreen} />
        <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
        <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="GroupChat" component={GroupChatScreen} />
        <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />
        <Stack.Screen name="NewGroupMembers" component={NewGroupMembersScreen} />
        <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} />
        <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
        <Stack.Screen name="NewChannel" component={NewChannelScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}