# Plan: CodeCall — Remote Interview Platform

## Vision

A browser-based technical interview tool where an interviewer and candidate
share a live video call + a collaborative code editor in the same screen.
No install, no signup required — just share a room link.

Think: a lightweight version of interviewing.io or CoderPad.

---

## What Carries Over from Current Project

Everything from the existing WebRTC project is reused as-is:

| Existing piece | Role in CodeCall |
|----------------|-----------------|
| `server/server.js` | Same signaling server — add 2 new Socket.IO events for code sync |
| `VideoCall.jsx` logic | Reused — video grid moves to a compact sidebar |
| `socket.js` singleton | Same pattern |
| Room join / leave flow | Same — room ID becomes the interview session ID |
| Mute / video toggle | Same controls |

---

## MVP Feature Set

These are the only features needed for a usable v1:

| # | Feature | Priority |
|---|---------|----------|
| 1 | Video call (existing) | MVP |
| 2 | Shared code editor with syntax highlighting | MVP |
| 3 | Language selector (JS, Python, Java, C++) | MVP |
| 4 | Code sync between both users (live) | MVP |
| 5 | Run code and show output | MVP |
| 6 | Text chat panel | MVP |
| 7 | Room link sharing (copy link button) | MVP |
| 8 | Interviewer notes panel (private, not shared) | V2 |
| 9 | Session timer | V2 |
| 10 | Recording | V2 |
| 11 | Question bank / problem library | V2 |
| 12 | Auth / login | V2 |

---

## Tech Stack Additions

| Addition | Package | Why |
|----------|---------|-----|
| Code editor | `@monaco-editor/react` | VS Code's editor in React — syntax highlight, autocomplete, 50+ languages |
| Code execution | Judge0 API (free tier) or Piston API | Run code server-side securely |
| Styling | Tailwind CSS | Fix KI-001, needed for layout |

No database needed for MVP — everything is ephemeral per session.

---

## New Folder Structure

```
codecall/
├── CLAUDE.md
├── devkit/
├── server/
│   └── server.js          ← add 2 new socket events: code-change, chat-message
└── client/
    └── src/
        ├── App.js
        ├── utils/
        │   └── socket.js
        └── components/
            ├── Interview.jsx       ← new root layout (replaces VideoCall as main)
            ├── CodeEditor.jsx      ← new — Monaco editor + language selector
            ├── VideoStrip.jsx      ← new — compact horizontal video strip
            ├── ChatPanel.jsx       ← new — text chat sidebar
            ├── OutputPanel.jsx     ← new — shows code run results
            └── Video.jsx           ← existing (finally implemented)
```

---

## Screen Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  CodeCall  [Room: abc-123]  [Copy Link]              [Leave]    │
├──────────────────────────────────┬──────────────────────────────┤
│                                  │                              │
│         CODE EDITOR              │      VIDEO STRIP             │
│   (Monaco — full height)         │  ┌────────┐  ┌────────┐     │
│                                  │  │  You   │  │  Them  │     │
│  Language: [JavaScript ▼]        │  └────────┘  └────────┘     │
│                                  │                              │
│                                  ├──────────────────────────────┤
│                                  │         CHAT PANEL           │
│                                  │  Interviewer: Hello!         │
│                                  │  Candidate: Hi there         │
│                                  │  [Type a message...]  [Send] │
├──────────────────────────────────┴──────────────────────────────┤
│  OUTPUT                                                   [Run] │
│  > Hello World                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## New Socket.IO Events Required

### Client → Server → All room members

#### `code-change`
```js
// emitted on every editor keystroke (debounced 50ms)
socket.emit('code-change', { roomId, code, language })

// server relays to all others in room:
socket.to(roomId).emit('code-change', { code, language })
```

#### `chat-message`
```js
socket.emit('chat-message', { roomId, text, senderName })

// server relays + adds timestamp:
socket.to(roomId).emit('chat-message', { text, senderName, timestamp })
```

No other server changes needed. Code execution goes directly from client → Judge0 API.

---

## Implementation Phases

### Phase 0 — Project Setup (Day 1, ~2 hours)
- [ ] Copy current webrtc project as base
- [ ] Install Tailwind CSS (fixes KI-001)
- [ ] Install `@monaco-editor/react`
- [ ] Create CLAUDE.md + devkit bootstrap for new project
- [ ] Set up new folder structure

### Phase 1 — Layout Skeleton (Day 1, ~3 hours)
- [ ] Build `Interview.jsx` — 2-column layout (editor left, video+chat right)
- [ ] Build `VideoStrip.jsx` — compact horizontal video display using existing WebRTC logic
- [ ] Implement `Video.jsx` — reusable video card with name label
- [ ] Wire up room join flow into the new layout

### Phase 2 — Code Editor (Day 2, ~4 hours)
- [ ] Build `CodeEditor.jsx` with Monaco
- [ ] Add language dropdown (JS, Python, Java, C++, Go)
- [ ] Add socket `code-change` emit on editor change (debounced)
- [ ] Add socket `code-change` listener to update editor for remote user
- [ ] Handle cursor conflict: don't update if the local user is currently typing

### Phase 3 — Chat Panel (Day 2, ~2 hours)
- [ ] Build `ChatPanel.jsx` with message list + input
- [ ] Add `chat-message` socket event on server
- [ ] Auto-scroll to latest message
- [ ] Show sender name + timestamp

### Phase 4 — Code Execution (Day 3, ~4 hours)
- [ ] Build `OutputPanel.jsx`
- [ ] Integrate Piston API (free, no key needed) or Judge0
- [ ] Run button sends code + language to API, shows stdout/stderr/error
- [ ] Show loading state while executing
- [ ] Handle execution timeout/error gracefully

### Phase 5 — Polish (Day 3–4, ~4 hours)
- [ ] Copy room link button
- [ ] Responsive layout adjustments
- [ ] Keyboard shortcut: Ctrl+Enter to run code
- [ ] Empty state for editor (placeholder prompt)
- [ ] Fix all known issues from the base project

---

## Effort Estimate

| Phase | Est. Time |
|-------|-----------|
| Phase 0 — Setup | 2 hours |
| Phase 1 — Layout | 3 hours |
| Phase 2 — Code Editor + Sync | 4 hours |
| Phase 3 — Chat | 2 hours |
| Phase 4 — Code Execution | 4 hours |
| Phase 5 — Polish | 4 hours |
| **Total** | **~3–4 days** |

---

## Risks & Watch-outs

| Risk | Mitigation |
|------|-----------|
| Code sync conflicts (both users typing at same time) | Debounce + disable remote update while local user is focused |
| Code execution API rate limits | Piston API is self-hostable and free; Judge0 has free tier |
| Monaco editor bundle size is large (~2MB) | Use dynamic import / lazy load |
| No TURN server = calls fail on different networks (KI-002) | Add Twilio TURN or Xirsys before sharing publicly |

---

## V2 Features (after MVP is working)

- Session timer (countdown)
- Interviewer private notes (not synced to candidate)
- Problem library (pre-loaded coding questions)
- Session recording with `MediaRecorder`
- Auth + dashboard (list past sessions)
- Highlight/annotate code lines (leave comments on specific lines)
