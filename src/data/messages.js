const m = (id, from, text, time, read = true, listTime) => ({ id, from, text, time, read, ...(listTime ? { listTime } : {}) });
const d = (id, label) => ({ id, kind: 'date', label });

export const seedMessages = {
  'p-u1': [
    d('a0', 'Yesterday'),
    m('a1', 'u1', 'Hey! Did you finish the UI assignment?', '18:02'),
    m('a2', 'me', 'Almost. I am working on the chat screen now.', '18:05'),
    m('a3', 'u1', 'Nice. Send me a photo of the design when you can.', '18:06'),
    d('a4', 'Today'),
    m('a5', 'me', 'Here is the sunset photo I mentioned.', '09:30'),
    m('a6', 'u1', 'Love the colours! Let us study together later today.', '09:41'),
  ],
  'p-u2': [
    d('b0', 'Today'),
    m('b1', 'me', 'Did you see the new lecture notes?', '10:12'),
    m('b2', 'u2', 'Yes, they are in the group.', '10:20', false),
    m('b3', 'u2', 'Can you review my navigation code?', '10:21', false),
  ],
  'p-u3': [
    d('c0', 'Monday'),
    m('c1', 'u3', 'Happy birthday! 🎉', '08:00', true, 'Mon'),
  ],
  'p-u4': [
    d('e0', 'Last week'),
    m('e1', 'me', 'Thanks for the help with the bug.', '16:40', true, 'Dec 4'),
    m('e2', 'u4', 'Anytime!', '16:45', true, 'Dec 4'),
  ],
  'p-u5': [
    d('h0', 'Last week'),
    m('h1', 'u5', 'See you at the meeting tomorrow.', '20:10', true, 'Dec 2'),
    m('h2', 'me', 'See you there.', '20:12', true, 'Dec 2'),
  ],
  g1: [
    d('g0', 'Today'),
    m('g1', 'u2', 'Good morning everyone! Reminder: demo videos are due soon.', '08:30'),
    m('g2', 'u1', 'Thanks Ben. Does the video need to show all 20 screens?', '08:34'),
    m('g3', 'u2', 'Yes, all 20, plus the AI prompt you used.', '08:36'),
    m('g4', 'me', 'I am recording mine this weekend.', '08:41'),
    m('g5', 'u3', 'Anyone has a good message bubble component?', '09:02'),
    m('g6', 'u5', 'I built one with Ionicons for the read ticks. Works great.', '09:10'),
    m('g7', 'u1', 'Share it please 🙏', '09:12', true, '09:12'),
  ],
  g2: [
    d('f0', 'Today'),
    m('f1', 'u7', 'Dinner at 7 tonight?', '12:10'),
    m('f2', 'me', 'Sounds good!', '12:14'),
    m('f3', 'u9', 'I will bring dessert 🍰', '12:20'),
  ],
};