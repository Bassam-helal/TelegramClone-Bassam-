// Small helpers shared by many screens.

export const nowTime = () => {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
};

// Opens the right conversation screen for a chat type.
export function openChat(navigation, chat) {
  const route =
    chat.type === 'private' ? 'PrivateChat' : chat.type === 'group' ? 'GroupChat' : 'ChannelFeed';
  navigation.navigate(route, { chatId: chat.id });
}

// Sorts contacts A-Z and groups them by first letter (for SectionList).
export function groupByLetter(list) {
  const map = {};
  [...list]
    .sort((a, b) => a.name.localeCompare(b.name))
    .forEach((x) => {
      const k = x.name[0].toUpperCase();
      (map[k] = map[k] || []).push(x);
    });
  return Object.keys(map)
    .sort()
    .map((k) => ({ title: k, data: map[k] }));
}