// Seed conversations. private -> contactId, group -> members/admin, channel -> posts.
export const seedChats = [
  { id: 'p-u1', type: 'private', contactId: 'u1', pinned: true, muted: false, unread: 0 },
  {
    id: 'g1', type: 'group', name: 'Study Group', color: '#65AADD', pinned: false, muted: true, unread: 5,
    description: 'React Native course: share notes, ask questions and help each other.',
    members: ['me', 'u1', 'u2', 'u3', 'u5'], admin: 'u2',
  },
  { id: 'p-u2', type: 'private', contactId: 'u2', pinned: false, muted: false, unread: 2 },
  {
    id: 'ch1', type: 'channel', name: 'Tech Daily', color: '#7BC862', pinned: false, muted: false, unread: 3,
    description: 'Daily news about mobile development, AI tools and gadgets.',
    link: 't.me/techdaily', subscribers: 12840,
    posts: [
      { id: 'ch1-1', text: 'Welcome to Tech Daily! Expect short, useful updates every morning.', time: '08:00', views: '9.8K', reactions: [{ emoji: '👍', count: 212 }, { emoji: '🔥', count: 64 }] },
      { id: 'ch1-2', text: 'New release notes are out. Faster startup and better navigation performance.', image: require('../../assets/media/photo3.jpg'), time: '09:15', views: '7.1K', reactions: [{ emoji: '👍', count: 128 }, { emoji: '😮', count: 21 }] },
      { id: 'ch1-3', text: 'Tip of the day: keep your components small and reusable.', time: '11:30', views: '4.2K', reactions: [{ emoji: '❤️', count: 87 }, { emoji: '👍', count: 45 }] },
    ],
  },
  { id: 'p-u3', type: 'private', contactId: 'u3', pinned: false, muted: true, unread: 1 },
  { id: 'p-u4', type: 'private', contactId: 'u4', pinned: false, muted: false, unread: 0 },
  {
    id: 'g2', type: 'group', name: 'Family', color: '#EE7AAE', pinned: false, muted: false, unread: 0,
    description: 'Family chat. Photos, plans and good news.',
    members: ['me', 'u6', 'u7', 'u9'], admin: 'me',
  },
  {
    id: 'ch2', type: 'channel', name: 'Design Inspiration', color: '#A695E7', pinned: false, muted: true, unread: 0,
    description: 'Colours, layouts and UI ideas collected every week.',
    link: 't.me/design_inspo', subscribers: 5320,
    posts: [
      { id: 'ch2-1', text: 'Palette of the week: warm sunset tones.', 
        image: require('../../assets/media/photo1.jpg'), 
        time: '10:05', views: '3.4K', reactions: [{ emoji: '😍', count: 96 }, { emoji: '👍', count: 51 }] },
      { id: 'ch2-2', text: 'Spacing tip: use multiples of 4 for a calmer layout.', time: '13:40', views: '2.9K', reactions: [{ emoji: '👍', count: 73 }] },
    ],
  },
  { id: 'p-u5', type: 'private', contactId: 'u5', pinned: false, muted: false, unread: 0 },
];