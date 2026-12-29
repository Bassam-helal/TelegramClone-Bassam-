# AI usage log

AI tool used: Claude (claude.ai)

## Prompt 1: project plan and code

**Prompt (what I sent):**
I pasted the full course assignment text (20 Telegram screens in React Native) and wrote:
"بدنا ننشئ هاد البروجكت" (we want to build this project).

**Output received:**
- A plan: Expo + React Navigation, folder structure (screens, components, data, context, theme, navigation),
  and a step-by-step schedule.
- The code for all files, including `src/components/MessageBubble.js`.

**How I used it:**
I created the files one by one in VS Code and ran the app with Expo.
Problems I fixed while running it:
- Moved the sample images into `assets/media` (the app could not find them).
- Cleared the Metro cache with `npx expo start -c` after an error.
- Created the README with setup steps and the demo code 12345.

## Prompt 2: improve the message bubble

**Prompt (what I sent):**
"Improve my MessageBubble component so it looks closer to the Telegram Android chat bubbles..."

**Output received:**
[paste the answer you got here]

**What I changed (my own edits):**
- [write the exact changes you applied, e.g. borderRadius 16 -> 18]
- [what you compared against the real Telegram app and what you noticed]

**Where it is used:** `src/components/MessageBubble.js`, used by Private Chat, Group Chat and the Chat Appearance preview.