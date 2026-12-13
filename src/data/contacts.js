export const NAME_COLORS = [
  '#E17076', '#7BC862', '#E5CA77', '#65AADD', '#A695E7', '#EE7AAE', '#6EC9CB', '#FAA774',
];

// The current (fictional) user. Change freely.
export const ME = {
  id: 'me',
  name: 'Sam Carter',
  phone: '+1 555 010 4477',
  username: '@samcarter',
  bio: 'Student building a Telegram UI',
  color: '#65AADD',
};

const C = (i, id, name, status, username) => ({
  id, name, status, username,
  phone: '+1 555 010 ' + (1000 + i),
  color: NAME_COLORS[i % NAME_COLORS.length],
});

export const contacts = [
  C(0, 'u1', 'Alice Johnson', 'online', '@alice_j'),
  C(1, 'u2', 'Ben Carter', 'last seen recently', '@ben_c'),
  C(2, 'u3', 'Chloe Martin', 'last seen today at 14:20', '@chloem'),
  C(3, 'u4', 'Daniel Lee', 'online', '@dan_lee'),
  C(4, 'u5', 'Emma Wilson', 'last seen yesterday at 21:05', '@emmaw'),
  C(5, 'u6', 'Frank Miller', 'last seen within a week', '@frankm'),
  C(6, 'u7', 'Grace Kim', 'online', '@gracekim'),
  C(7, 'u8', 'Henry Adams', 'last seen recently', '@henry_a'),
  C(0, 'u9', 'Isabella Rossi', 'last seen today at 09:48', '@bella_r'),
  C(1, 'u10', 'Jack Turner', 'last seen a long time ago', '@jackt'),
  C(2, 'u11', 'Layla Hassan', 'online', '@layla_h'),
  C(3, 'u12', 'Omar Khalid', 'last seen recently', '@omar_k'),
];