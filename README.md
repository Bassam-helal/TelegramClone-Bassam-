# Telegram UI Prototype (React Native + Expo)

A 20-screen prototype that recreates the Telegram (Android) interface: sign-in, chats, groups, channels,
shared media, settings and appearance. All data is local and fictional. There is no backend and no real SMS.

## Demo sign-in

| Field | Value |
|---|---|
| Phone number | any number with 6+ digits (tap **Use sample number**) |
| **Verification code** | **`12345`** |

## Setup

```bash
git clone https://github.com/Bassam-helal/TelegramClone-Bassam-.git
cd TelegramClone-Bassam-
cd TelegramClone
npm install
npx expo start
```

Open the project on a phone with **Expo Go** (scan the QR code) or on an Android emulator (press `a`).
If the QR code does not connect, try `npx expo start --tunnel`.

## Project structure

```
App.js                    app entry (providers + navigator)
assets/media/             sample images
docs/ai-prompts.md        AI prompt(s) used + how the output was used/changed
src/
  theme/theme.js          light/dark colours, accent colours, text-size steps
  context/AppContext.js   global state: theme, accent, text size, chats, messages
  navigation/             RootNavigator (all 20 screens)
  data/                   fictional contacts, chats, messages, media, countries
  components/             Avatar, Header, ChatRow, ContactRow, MessageBubble, ChatBody, ...
  screens/                the 20 screens
```

## Screens

1 Welcome · 2 Phone Number · 3 Verification Code · 4 Chat List · 5 Global Search · 6 Contacts ·
7 New Message · 8 Private Chat · 9 Contact Profile · 10 Shared Media · 11 Media Viewer · 12 Group Chat ·
13 Group Information · 14 New Group (Members) · 15 New Group (Details) · 16 Channel Feed ·
17 Channel Information · 18 New Channel · 19 Settings · 20 Chat Appearance

Related screens share data by id (`contactId`, `chatId`), so the correct contact, group or channel
appears everywhere. New groups and channels you create show up in the chat list.

## Reusable component

`src/components/MessageBubble.js` renders every message bubble (private chats, group chats, and the
Chat Appearance preview). Its colours and font size come from the theme in `AppContext`, so changing
theme, accent colour or text size updates all bubbles immediately.

## Use of AI

See `docs/ai-prompts.md`.