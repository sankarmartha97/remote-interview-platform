# CodeCall — Requirements & Technical Specification

**Version:** 1.0  
**Date:** 2026-05-15  
**Status:** Draft — Approved for Implementation  
**Project:** Remote Interview Platform (CodeCall)  
**Author:** Sankar Martha  

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Stakeholders & Users](#2-stakeholders--users)
3. [User Personas](#3-user-personas)
4. [User Stories](#4-user-stories)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [System Architecture](#7-system-architecture)
8. [Component Specification](#8-component-specification)
9. [Socket Event Specification](#9-socket-event-specification)
10. [External API Specification](#10-external-api-specification)
11. [UI & Layout Specification](#11-ui--layout-specification)
12. [Data Models](#12-data-models)
13. [State Management Design](#13-state-management-design)
14. [Security Requirements](#14-security-requirements)
15. [Performance Requirements](#15-performance-requirements)
16. [Error Handling Specification](#16-error-handling-specification)
17. [Testing Requirements](#17-testing-requirements)
18. [Deployment Requirements](#18-deployment-requirements)
19. [Acceptance Criteria](#19-acceptance-criteria)
20. [Out of Scope — V2](#20-out-of-scope--v2)
21. [Risks & Mitigation](#21-risks--mitigation)
22. [Open Questions](#22-open-questions)

---

## 1. Project Overview

### 1.1 Problem Statement

Technical interviews today require candidates and interviewers to simultaneously manage multiple disconnected tools — a video call on one platform, a code editor on another, a chat window somewhere else. This context-switching breaks interview flow, creates setup friction, and disadvantages candidates unfamiliar with the tooling.

### 1.2 Solution

**CodeCall** is a single-URL, browser-based technical interview platform that combines:
- Live video call (WebRTC, peer-to-peer)
- Shared collaborative code editor (Monaco, synced in real-time)
- Text chat panel
- Code execution with output display

No installation. No signup. One link shared between two people starts an interview session.

### 1.3 Positioning

| Competitor | Gap CodeCall Fills |
|---|---|
| Google Meet + shared doc | No code editor; no code execution |
| CoderPad | Requires account; paid; no native video |
| interviewing.io | Full platform; heavy; requires registration |
| HackerRank Interview | Overkill for casual use; requires setup |

CodeCall targets: **lightweight, instant, zero-friction technical screening sessions**.

### 1.4 What Carries Over from Existing Project

The existing WebRTC signaling server and all peer connection logic are reused as-is. The only server additions are 2 new Socket.IO relay events. No database is needed for MVP.

---

## 2. Stakeholders & Users

| Role | Person / Group | Interest |
|---|---|---|
| Developer / Owner | Sankar Martha | Build, ship, and maintain the platform |
| Primary User A | Interviewer | Conducts technical screening |
| Primary User B | Candidate | Takes the interview |
| Secondary | Recruiters | Share room link with candidates |

---

## 3. User Personas

### Persona 1 — The Interviewer (Priya, Senior Engineer)
- Works at a startup; conducts 3–4 technical screens per week
- Frustrated by switching between Zoom + Google Docs + running code locally
- Wants: one link to share, code visible side-by-side with candidate's face, ability to run candidate's code herself
- Does NOT want: long setup, mandatory accounts, slow tools

### Persona 2 — The Candidate (Arjun, Job Seeker)
- Applying to mid-level roles; anxious about interview setup
- Often on a personal laptop; may have limited internet (mobile hotspot)
- Wants: clear instructions, no install required, works on first try
- Does NOT want: to be asked to install software or create accounts mid-interview

---

## 4. User Stories

### Session Start
- `US-01` As an interviewer, I want to create a room by visiting a URL so that I can start a session without signing up.
- `US-02` As an interviewer, I want to copy a room link with one click so that I can paste it into email/Slack for the candidate.
- `US-03` As a candidate, I want to join a session via a shared link so that I arrive in the same room automatically without typing a room ID.

### Video Call
- `US-04` As a user, I want to see my own video and the other person's video simultaneously so that the session feels like a real conversation.
- `US-05` As a user, I want to mute/unmute my microphone without leaving the call so that I can manage background noise.
- `US-06` As a user, I want to turn my camera on/off so that I can protect my privacy when needed.
- `US-07` As a user, I want to leave the session cleanly so that no resources (camera, mic) remain active.

### Code Editor
- `US-08` As a candidate, I want to type code in a real editor with syntax highlighting so that I can write code comfortably.
- `US-09` As an interviewer, I want to see the candidate's keystrokes in real-time so that I can observe their thinking, not just the final answer.
- `US-10` As a user, I want to select the programming language so that the editor highlights syntax correctly.
- `US-11` As an interviewer, I want to type in the editor too so that I can add hints, fix typos, or scaffold starter code.

### Code Execution
- `US-12` As a user, I want to click Run and see the output of the code so that we can verify the solution works.
- `US-13` As a user, I want to see stdout, stderr, and runtime errors in the output panel so that debugging is easy.
- `US-14` As a user, I want a keyboard shortcut (Ctrl+Enter) to run code so that I don't interrupt my flow.
- `US-15` As a user, I want a loading state while code is executing so that I know the system is working.

### Chat
- `US-16` As a user, I want to send text messages to the other person so that I can share links, clarify questions, or paste error messages.
- `US-17` As a user, I want to see who sent each message and when so that the conversation is readable.
- `US-18` As a user, I want the chat to auto-scroll to the latest message so that I never miss new input.

---

## 5. Functional Requirements

Priority codes: **P0** = Must Have (MVP blocker), **P1** = Should Have (MVP complete), **P2** = Nice to Have (V2)

### 5.1 Session Management

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | User can enter a room ID and join a session | P0 |
| FR-02 | URL contains room ID as query param (`?room=abc-123`) so sharing the URL auto-fills the room | P0 |
| FR-03 | Copy Link button copies the full URL with room ID to clipboard | P0 |
| FR-04 | Room ID is auto-generated (UUID v4) when no `?room=` param is present | P1 |
| FR-05 | Leave button ends the session and releases camera/microphone | P0 |
| FR-06 | Disconnecting a user removes them from the room | P0 |

### 5.2 Video Call

| ID | Requirement | Priority |
|---|---|---|
| FR-10 | Local video stream displayed in a video element | P0 |
| FR-11 | Remote peer video stream displayed when connected | P0 |
| FR-12 | Mute toggle disables/enables local audio track | P0 |
| FR-13 | Camera toggle disables/enables local video track | P0 |
| FR-14 | Video elements are muted for local audio (no echo) | P0 |
| FR-15 | If camera/mic permission is denied, show an inline error (not `alert()`) | P1 |
| FR-16 | If remote peer disconnects, their video tile is removed | P0 |

### 5.3 Code Editor

| ID | Requirement | Priority |
|---|---|---|
| FR-20 | Monaco Editor renders in the left panel with syntax highlighting | P0 |
| FR-21 | Language selector dropdown offers: JavaScript, Python, Java, C++, Go | P0 |
| FR-22 | Changing language updates Monaco's language mode | P0 |
| FR-23 | Editor changes are emitted to the server (debounced 50ms) | P0 |
| FR-24 | Receiving a `code-change` event updates the editor for the remote user | P0 |
| FR-25 | Remote updates do NOT fire another `code-change` emit (no echo loop) | P0 |
| FR-26 | If both users type simultaneously, last write wins (no merge conflict) | P1 |
| FR-27 | Editor shows a placeholder prompt when code is empty | P1 |
| FR-28 | Monaco is loaded via dynamic import (lazy) to minimize initial bundle | P1 |

### 5.4 Code Execution

| ID | Requirement | Priority |
|---|---|---|
| FR-30 | Run button sends current code + language to the Piston API | P0 |
| FR-31 | Output panel displays stdout from the execution result | P0 |
| FR-32 | Output panel displays stderr and compile errors distinctly (red text) | P0 |
| FR-33 | Loading spinner shown while execution is in progress | P0 |
| FR-34 | Execution timeout shows a friendly message (not a raw error) | P1 |
| FR-35 | Ctrl+Enter keyboard shortcut triggers Run | P1 |
| FR-36 | Run is disabled while another execution is in progress | P1 |
| FR-37 | Output panel clears on new run (not stacked) | P0 |

### 5.5 Chat

| ID | Requirement | Priority |
|---|---|---|
| FR-40 | Chat input allows typing and sending text messages | P0 |
| FR-41 | Pressing Enter sends the message | P0 |
| FR-42 | Each message shows sender name, text, and timestamp | P0 |
| FR-43 | Messages auto-scroll to the latest on new receive | P0 |
| FR-44 | Chat panel is visible by default; collapsible is optional | P2 |
| FR-45 | Sender name defaults to "Interviewer" or "Candidate" based on who created the room | P2 |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| ID | Requirement | Target |
|---|---|---|
| NFR-01 | Initial page load time | < 3 seconds on broadband |
| NFR-02 | Monaco editor load time (lazy) | < 1.5 seconds after page load |
| NFR-03 | Code sync latency (keystroke → remote update) | < 200ms on LAN |
| NFR-04 | Code execution response time (Piston API) | < 5 seconds for simple programs |
| NFR-05 | WebRTC connection establishment time | < 4 seconds (STUN success) |
| NFR-06 | Socket.IO event relay latency | < 50ms (same region) |

### 6.2 Reliability

| ID | Requirement |
|---|---|
| NFR-10 | If a user disconnects and rejoins, they should be able to re-enter the same room |
| NFR-11 | WebRTC peer connection failure triggers a cleanup + visible error state |
| NFR-12 | Piston API failure shows an error message, does not crash the UI |

### 6.3 Browser Compatibility

| Browser | Support Level |
|---|---|
| Chrome 100+ | Full — primary target |
| Firefox 100+ | Full |
| Edge 100+ | Full |
| Safari 15+ | Best-effort (WebRTC quirks) |
| Mobile Safari | Best-effort |

### 6.4 Accessibility

- All interactive elements have visible focus states
- Buttons have `aria-label` attributes
- Color is not the only way to convey error state (icon + text)

### 6.5 Usability

- A user with no prior knowledge of the tool should be able to start a session in under 60 seconds
- No account creation or installation required
- All critical actions visible in one screen (no buried menus)

---

## 7. System Architecture

### 7.1 High-Level Diagram

```
┌───────────────────────────────┐        ┌───────────────────────────────┐
│       Browser A (React)       │        │       Browser B (React)       │
│                               │        │                               │
│  Interview.jsx                │        │  Interview.jsx                │
│  ├── VideoStrip.jsx           │        │  ├── VideoStrip.jsx           │
│  ├── CodeEditor.jsx           │        │  ├── CodeEditor.jsx           │
│  ├── ChatPanel.jsx            │        │  ├── ChatPanel.jsx            │
│  └── OutputPanel.jsx          │        │  └── OutputPanel.jsx          │
│                               │        │                               │
│  hooks/                       │        │  hooks/                       │
│  ├── useWebRTC.js             │        │  ├── useWebRTC.js             │
│  └── useCodeSync.js           │        │  └── useCodeSync.js           │
└──────────┬────────────────────┘        └──────────┬────────────────────┘
           │  Socket.IO                             │  Socket.IO
           │  (signaling + code + chat)             │
           ▼                                        ▼
┌──────────────────────────────────────────────────────────────────────┐
│                  Node.js + Socket.IO Server  (port 5001)             │
│                  server/server.js                                    │
│                                                                      │
│  Events: join-room, offer, answer, ice-candidate, leave-room         │
│  NEW:    code-change (relay), chat-message (relay + timestamp)       │
└──────────────────────────────────────────────────────────────────────┘
           │  WebRTC P2P (after signaling)
           │  Video + Audio (direct, NOT through server)
           └────────────────────────────────────────────────────────►

                                                  ┌───────────────────┐
                              HTTP POST            │   Piston API      │
           Browser ─────────────────────────────► │  (code execution) │
                              (direct from client) │  api.paiza.io     │
                                                  └───────────────────┘
```

### 7.2 Data Flow Summary

| Data Type | Path | Storage |
|---|---|---|
| Video/Audio | Browser A ↔ Browser B (WebRTC P2P) | Never stored |
| Code content | Browser → Server → Browser (Socket.IO relay) | Never stored |
| Chat messages | Browser → Server → Browser (Socket.IO relay) | Never stored |
| Code execution | Browser → Piston API → Browser | Never stored |
| Room state | Server in-memory `rooms{}` | Lost on restart |

**No database is required for MVP.** All data is ephemeral per session.

### 7.3 New Folder Structure

```
client/src/
├── App.js                    ← Updated: renders Interview.jsx
├── index.js
├── index.css
├── utils/
│   └── socket.js             ← Unchanged singleton
├── hooks/                    ← NEW
│   ├── useWebRTC.js          ← Extracted from VideoCall.jsx
│   └── useCodeSync.js        ← NEW: debounced code emit + receive
└── components/
    ├── Interview.jsx          ← NEW: root layout shell
    ├── VideoStrip.jsx         ← NEW: compact video row
    ├── Video.jsx              ← IMPLEMENTED (was empty)
    ├── CodeEditor.jsx         ← NEW: Monaco + language selector
    ├── ChatPanel.jsx          ← NEW: messages + input
    ├── OutputPanel.jsx        ← NEW: execution results
    └── VideoCall.jsx          ← DEPRECATED: keep for reference, not used
```

---

## 8. Component Specification

### 8.1 `Interview.jsx` — Root Layout Shell

**Purpose:** Owns layout only. Passes props down. No WebRTC or socket logic.

**Props:** none (top-level route component)

**State it owns:**
- `roomId: string` — from URL param `?room=` or generated UUID
- `joined: boolean` — controls pre-join vs in-session view
- `userName: string` — "Interviewer" | "Candidate" (derived: creator vs joiner)

**Renders:**
- Pre-join: room ID display + Join button + Copy Link
- In-session: 2-column layout (CodeEditor left, VideoStrip + ChatPanel right) + OutputPanel bottom

---

### 8.2 `useWebRTC.js` — WebRTC Logic Hook

**Purpose:** Extracted from VideoCall.jsx. Owns all peer connection and stream management.

**Returns:**
```js
{
  localStream,        // MediaStream | null
  participants,       // string[] of remote socket IDs
  remoteStreamsRef,   // { [socketId]: MediaStream }
  muted,             // boolean
  videoOff,          // boolean
  joinRoom,          // (roomId: string) => void
  leaveRoom,         // () => void
  toggleMute,        // () => void
  toggleVideo,       // () => void
  mediaError,        // string | null — camera/mic error message
}
```

**Key change from VideoCall.jsx:** `mediaError` state replaces the `alert()` call (fixes KI-005).

---

### 8.3 `VideoStrip.jsx` — Compact Video Row

**Purpose:** Renders local + remote videos in a horizontal strip.

**Props:**
```js
{
  localStream: MediaStream,
  participants: string[],
  remoteStreamsRef: React.MutableRefObject,
  muted: boolean,
  videoOff: boolean,
  onToggleMute: () => void,
  onToggleVideo: () => void,
  onLeave: () => void,
}
```

**Renders:** Row of `<Video>` tiles + Mute / Cam / Leave controls below.

---

### 8.4 `Video.jsx` — Single Video Tile (implements KI-003)

**Purpose:** Reusable video card. Accepts a stream and a label.

**Props:**
```js
{
  stream: MediaStream | null,
  label: string,          // "You" | remote socket ID (truncated) | name
  muted?: boolean,        // true for local video to prevent echo
  videoOff?: boolean,     // shows avatar placeholder when true
}
```

**Renders:** `<video>` element + name label overlay. Shows initials avatar when video is off.

---

### 8.5 `CodeEditor.jsx` — Monaco Editor + Language Selector

**Purpose:** Collaborative code editor. Emits and receives code changes.

**Props:**
```js
{
  roomId: string,
  onCodeChange: (code: string, language: string) => void,  // called after debounce
}
```

**Internal state:**
- `code: string` — current editor content
- `language: string` — selected language (default: `javascript`)
- `isRemoteUpdate: React.MutableRefObject<boolean>` — flag to suppress echo emit

**Languages supported:**

| Display Name | Monaco Language ID | Piston Runtime |
|---|---|---|
| JavaScript | `javascript` | `node` |
| Python | `python` | `python` |
| Java | `java` | `java` |
| C++ | `cpp` | `cpp` |
| Go | `go` | `go` |

**Key behavior:**
1. User types → `onChange` fires → set `code` state → debounce 50ms → emit `code-change`
2. Receive remote `code-change` → set `isRemoteUpdate.current = true` → update editor value → reset flag
3. `isRemoteUpdate === true` during step 2 prevents emit in step 1

---

### 8.6 `useCodeSync.js` — Code Sync Hook

**Purpose:** Manages socket emit/receive for code changes. Keeps CodeEditor.jsx clean.

**Returns:**
```js
{
  remoteCode: string | null,       // last code received from remote peer
  remoteLanguage: string | null,   // last language received from remote peer
  emitCodeChange: (code, language) => void,  // debounced 50ms
}
```

---

### 8.7 `ChatPanel.jsx` — Text Chat

**Purpose:** Full chat UI + socket integration.

**Props:**
```js
{
  roomId: string,
  senderName: string,
}
```

**Internal state:**
- `messages: Message[]` — array of `{ text, senderName, timestamp, isOwn }`
- `input: string` — current input field value

**Behavior:**
- On send: emit `chat-message` + push to local `messages` immediately (optimistic)
- On receive: push to `messages` with `isOwn: false`
- Auto-scroll to bottom on new message via `useEffect` + `scrollIntoView`

---

### 8.8 `OutputPanel.jsx` — Code Execution Results

**Purpose:** Run button + output display.

**Props:**
```js
{
  code: string,
  language: string,
}
```

**Internal state:**
- `output: string | null`
- `error: string | null`
- `loading: boolean`
- `executionTime: number | null` — milliseconds shown as `1.2s`

**Behavior:**
1. Run clicked → `loading = true`, clear previous output
2. POST to Piston API with `{ language, code }`
3. On success → show `stdout` (green) and `stderr` (red) separately
4. On error / timeout → show error message inline, never crash

---

## 9. Socket Event Specification

### Existing Events (no changes)

`join-room`, `offer`, `answer`, `ice-candidate`, `leave-room`, `user-joined`, `user-left`, `all-participants` — see `devkit/SERVER_DOCS.md`

### New Events

#### `code-change` — Client → Server → Room

**Direction:** Client emits → Server relays to all other sockets in room

**Client emit payload:**
```js
socket.emit('code-change', {
  roomId: string,    // current room
  code: string,      // full editor content
  language: string,  // monaco language ID
})
```

**Server handler (adds to server.js):**
```js
socket.on('code-change', ({ roomId, code, language }) => {
  socket.to(roomId).emit('code-change', { code, language });
});
```

**Client receive payload:**
```js
socket.on('code-change', ({ code, language }) => { ... })
```

**Notes:**
- Server does NOT echo back to sender (`socket.to()` not `io.to()`)
- Client debounces 50ms before emitting
- Full code string sent each time (not a diff) — acceptable for MVP

---

#### `chat-message` — Client → Server → Room

**Direction:** Client emits → Server adds timestamp → relays to all other sockets in room

**Client emit payload:**
```js
socket.emit('chat-message', {
  roomId: string,
  text: string,
  senderName: string,
})
```

**Server handler (adds to server.js):**
```js
socket.on('chat-message', ({ roomId, text, senderName }) => {
  socket.to(roomId).emit('chat-message', {
    text,
    senderName,
    timestamp: new Date().toISOString(),
  });
});
```

**Client receive payload:**
```js
socket.on('chat-message', ({ text, senderName, timestamp }) => { ... })
```

**Notes:**
- Sender adds message to their own UI immediately (optimistic, no server echo)
- Receiver gets the timestamped version from the server

---

## 10. External API Specification

### Piston API — Code Execution

**Base URL:** `https://emkc.org/api/v2/piston`  
**Authentication:** None (free, public)  
**Rate limit:** ~60 requests/min (sufficient for interview use)

#### Execute Code

**Request:**
```
POST https://emkc.org/api/v2/piston/execute
Content-Type: application/json
```

```json
{
  "language": "node",
  "version": "*",
  "files": [
    {
      "name": "main.js",
      "content": "console.log('Hello World')"
    }
  ]
}
```

**Language → Piston runtime mapping:**

| User Selection | `language` value | `files[0].name` |
|---|---|---|
| JavaScript | `node` | `main.js` |
| Python | `python` | `main.py` |
| Java | `java` | `Main.java` |
| C++ | `cpp` | `main.cpp` |
| Go | `go` | `main.go` |

**Success Response (200):**
```json
{
  "run": {
    "stdout": "Hello World\n",
    "stderr": "",
    "code": 0,
    "signal": null,
    "output": "Hello World\n"
  }
}
```

**Error handling in client:**

| Condition | What to show |
|---|---|
| `run.code !== 0` | Show `run.stderr` in red |
| Network error | "Could not reach execution server. Check your connection." |
| Timeout (>10s) | "Execution timed out. Try a simpler test case." |
| `run.stdout` empty | Show "(no output)" in muted text |

---

## 11. UI & Layout Specification

### 11.1 Color Palette (Option A — Dark Terminal, selected)

| Token | Value | Usage |
|---|---|---|
| `bg-base` | `#0d1117` | Page background |
| `bg-surface` | `#161b22` | Panels, header |
| `bg-elevated` | `#21262d` | Input fields, chat bubbles |
| `accent-blue` | `#58a6ff` | Links, room ID, focus rings |
| `accent-green` | `#3fb950` | Run button, success output |
| `accent-red` | `#f85149` | Errors, stderr output |
| `text-primary` | `#e6edf3` | Main text |
| `text-muted` | `#8b949e` | Timestamps, placeholders |
| `border` | `#30363d` | Panel dividers |

Monaco theme: `github-dark`  
Font: `JetBrains Mono` for editor, `Inter` for UI

### 11.2 Screen Layout — Full Dimensions

```
┌────────────────────────────────────────────────────────────────── 100vw ──┐
│ HEADER (48px)  ◆ CodeCall  [Room: abc-123]  [⎘ Copy]         [✕ Leave]  │
├────────────── 60% ─────────────────┬──────────── 40% ────────────────────┤
│                                    │                             │
│  EDITOR PANEL (full height - 48px  │  VIDEO STRIP (240px)        │
│  - output panel height)            │  ┌──────────┐ ┌──────────┐  │
│                                    │  │  You     │ │  Them    │  │
│  [JavaScript ▼]                    │  │          │ │          │  │
│                                    │  └──────────┘ └──────────┘  │
│  1  ...                            │  [🎤] [📷] controls          │
│  2  ...                            ├─────────────────────────────┤
│  3  ...                            │  CHAT PANEL (flex-grow)     │
│                                    │  ─────────────────────────  │
│                                    │  Interviewer: Ready?        │
│                                    │  You: Yes!                  │
│                                    │  ─────────────────────────  │
│                                    │  [Message...]      [Send]   │
├────────────────────────────────────┴─────────────────────────────┤
│  OUTPUT PANEL (200px)        [▶ Run]  [Ctrl+Enter]      ⏱ 1.2s  │
│  > Hello World                                                    │
└───────────────────────────────────────────────────────────────────┘
```

### 11.3 Pre-Join Screen

```
┌──────────────────────────────────────────────────────────────────┐
│                                                                  │
│                       ◆ CodeCall                                 │
│              Technical Interviews, Simplified                    │
│                                                                  │
│              ┌──────────────────────────────────┐               │
│              │  Room ID: abc-123-def-456         │               │
│              └──────────────────────────────────┘               │
│                                                                  │
│              [  Join Session  ]  [  Copy Link  ]                 │
│                                                                  │
│              ─────────────────────────────────────               │
│              Your camera will be requested on join.              │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 11.4 Responsive Behavior

| Viewport | Layout |
|---|---|
| > 1024px | Full 2-column layout as above |
| 768px–1024px | Editor takes 100% width; video strip collapses to small row at top |
| < 768px | Stacked: Video → Editor → Output → Chat (tabs to switch) |

---

## 12. Data Models

### 12.1 Chat Message

```ts
interface ChatMessage {
  id: string;           // uuid, client-generated
  text: string;
  senderName: string;
  timestamp: string;    // ISO 8601
  isOwn: boolean;       // true = sent by this client
}
```

### 12.2 Code State (in-memory, not persisted)

```ts
interface CodeState {
  code: string;
  language: LanguageId;
}

type LanguageId = 'javascript' | 'python' | 'java' | 'cpp' | 'go';
```

### 12.3 Execution Result

```ts
interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
  error?: string;       // network/timeout error message
}
```

### 12.4 Room State (server-side, in-memory)

```js
// server.js
const rooms = {
  'abc-123': new Set(['socketId_A', 'socketId_B'])
}
```

No changes to this structure. Server restart clears all rooms (acceptable for MVP — see KI-006).

---

## 13. State Management Design

No global state library needed. All state is local to components or lifted to `Interview.jsx`.

### State Location Map

| State | Lives In | Why |
|---|---|---|
| `roomId` | `Interview.jsx` | Needed by multiple children |
| `joined` | `Interview.jsx` | Controls top-level layout switch |
| `localStream` | `useWebRTC.js` | Internal to WebRTC logic |
| `participants` | `useWebRTC.js` | Drives VideoStrip rendering |
| `muted`, `videoOff` | `useWebRTC.js` | Controlled by WebRTC hook |
| `code`, `language` | `CodeEditor.jsx` | Local editor state |
| `remoteCode` | `useCodeSync.js` | Applied to editor externally |
| `messages` | `ChatPanel.jsx` | Self-contained |
| `output`, `loading` | `OutputPanel.jsx` | Self-contained |

### Why No Redux / Zustand

- All state is either local to one component or lifted one level to `Interview.jsx`
- No deeply nested sharing of the same state
- Adding a state library would add overhead with no benefit at this scale

---

## 14. Security Requirements

| ID | Requirement | Implementation |
|---|---|---|
| SEC-01 | Room IDs must not be guessable | Use UUID v4 (122 bits of entropy) |
| SEC-02 | Code execution must not run on our server | Use Piston API (sandboxed, external) |
| SEC-03 | No user credentials stored | No auth in MVP |
| SEC-04 | Socket messages must not be echoed to sender | Use `socket.to()` not `io.to()` |
| SEC-05 | Piston API responses must be sanitized before render | Render as `<pre>` text, never `dangerouslySetInnerHTML` |
| SEC-06 | CORS on signaling server locked to client origin in prod | `CORS_ORIGIN` env var in server |
| SEC-07 | No sensitive data in Socket.IO payloads | Only `roomId`, `code`, `text`, `senderName` |

**Note on SEC-01:** UUID v4 room IDs make brute-force room discovery computationally infeasible. However, anyone with the link can join. Passwords are a V2 feature.

---

## 15. Performance Requirements

### 15.1 Code Sync Optimization

```
User types keystroke
       │
       ▼
Local state updates immediately (no lag)
       │
       ▼ (debounce 50ms)
Only if code changed since last emit:
       │
       ▼
socket.emit('code-change', { roomId, code, language })
```

This pattern ensures:
- No lag on local typing
- Maximum 20 emits/second (every 50ms)
- No duplicate emits for same content

### 15.2 Monaco Lazy Loading

```jsx
// In CodeEditor.jsx
const MonacoEditor = React.lazy(() => import('@monaco-editor/react'));

// In render:
<Suspense fallback={<div>Loading editor...</div>}>
  <MonacoEditor ... />
</Suspense>
```

### 15.3 Remote Video Rendering

- `peersRef` and `remoteStreamsRef` stay as `useRef` (not state) — no re-render on peer state change
- Only `participants` array (state) changes trigger re-render; stream attachment happens via ref callback

---

## 16. Error Handling Specification

| Error Scenario | User-Visible Message | Recovery |
|---|---|---|
| Camera/mic denied | "Camera access was denied. Please allow it in your browser settings." | Show instructions link |
| Camera not found | "No camera detected. You can still join with audio only." | Allow join without video |
| WebRTC connection failed | "Could not connect to the other person. Try refreshing." | Auto-retry once, then show message |
| Socket disconnected | "Connection lost. Reconnecting…" | Socket.IO auto-reconnect |
| Piston API down | "Code execution is unavailable right now." | Disable Run button |
| Piston timeout | "Execution timed out." | Allow retry |
| Piston runtime error | Show `stderr` in red, with exit code | No action needed |
| Room full (if limit added) | "This room is full." | Show message |

---

## 17. Testing Requirements

### 17.1 Manual Test Checklist (MVP Gate)

**Session flow:**
- [ ] Open app → room ID auto-generated in URL
- [ ] Copy Link → paste in new tab → joins same room
- [ ] Both users see each other's video
- [ ] Mute/unmute works for both users
- [ ] Camera on/off works for both users
- [ ] Leave → camera icon returns to browser indicator off

**Code sync:**
- [ ] User A types → User B sees changes within 200ms
- [ ] User B types → User A sees changes within 200ms
- [ ] Language change propagates to both users
- [ ] Fast typing does not cause lag on remote side

**Code execution:**
- [ ] JavaScript `console.log('hello')` → shows `hello`
- [ ] Python `print('hello')` → shows `hello`
- [ ] Syntax error → shows error message in red
- [ ] Ctrl+Enter triggers run
- [ ] Run button disabled during execution

**Chat:**
- [ ] Message sent → appears in sender's panel immediately
- [ ] Message received → appears in receiver's panel
- [ ] Timestamp shown
- [ ] Auto-scroll works

**Network:**
- [ ] Test on two different browsers (Chrome + Firefox)
- [ ] Test on two different machines on same WiFi

### 17.2 Known Untestable Cases (MVP)

- Cross-NAT WebRTC (requires TURN server — V2)
- More than 2 participants in one room (mesh WebRTC degrades at 3+)
- Mobile browser (best-effort)

---

## 18. Deployment Requirements

### 18.1 Server (server.js)

| Platform | Config |
|---|---|
| Railway / Render / Fly.io | Deploy as Node.js app; set `PORT` env var |
| Env vars required | `PORT`, `CORS_ORIGIN` (set to client domain) |

### 18.2 Client (React)

| Platform | Config |
|---|---|
| Vercel / Netlify / Cloudflare Pages | Static React build (`npm run build`) |
| Env vars required | `REACT_APP_SIGNALING_URL` (set to server URL) |

### 18.3 Dev Environment

```bash
# Server
cd server && npm install && npm run dev   # port 5001

# Client
cd client && npm install && npm start    # port 3000
```

### 18.4 New Dependencies to Install

```bash
# Client
npm install @monaco-editor/react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

No new server dependencies needed.

---

## 19. Acceptance Criteria

The MVP is complete when **all** of the following are true:

| # | Criterion |
|---|---|
| AC-01 | Two users can join the same room via a shared URL |
| AC-02 | Both users see live video and hear live audio from each other |
| AC-03 | Code typed by either user appears in the other's editor within 200ms |
| AC-04 | Language selector updates syntax highlighting for both users |
| AC-05 | Run button executes code and shows stdout/stderr in the output panel |
| AC-06 | Chat messages are delivered and displayed with sender + timestamp |
| AC-07 | Copy Link button puts the full room URL in the clipboard |
| AC-08 | Leaving the session stops all tracks and cleans up peer connections |
| AC-09 | Camera/mic errors show inline messages, not `alert()` dialogs |
| AC-10 | Page loads in under 3 seconds on broadband |
| AC-11 | No console errors in a full session flow on Chrome |

---

## 20. Out of Scope — V2

These features are explicitly excluded from MVP. Do not build them now.

| Feature | Reason Deferred |
|---|---|
| User authentication / login | Adds complexity; not needed for basic use |
| Session history / replay | Requires database |
| Interviewer private notes | Nice to have; not blocking |
| Session timer | Cosmetic; not blocking |
| Session recording | Complex; `MediaRecorder` API has edge cases |
| Problem library / question bank | Requires database + content |
| TURN server | Infrastructure cost; works on same-network for MVP |
| More than 2 users | Mesh WebRTC doesn't scale; would need SFU (Livekit, mediasoup) |
| Screen sharing | Valuable but not core to MVP |
| Code diff / history | Editor extension work; not needed for V1 |

---

## 21. Risks & Mitigation

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Code sync creates an emit loop (A updates B updates A) | High | Breaking | `isRemoteUpdate` ref flag suppresses emit during remote apply |
| Monaco bundle size causes slow initial load | High | Medium | `React.lazy` + `Suspense` defers load until editor mounts |
| Both users type at same time → cursor jumps | Medium | Low | Last-write-wins is acceptable for MVP; flag as known behavior |
| Piston API rate limit or downtime | Low | Medium | Show friendly error; Piston is self-hostable as fallback |
| WebRTC fails across different networks (no TURN) | High | Medium | Document as known limitation; add TURN in V2 |
| Socket.IO disconnects mid-session | Medium | High | Socket.IO has built-in reconnection; re-join flow for V2 |
| `getUserMedia` blocked by browser permissions | Medium | High | Show inline error message with browser settings link (fixes KI-005) |

---

## 22. Open Questions

| # | Question | Owner | Decision Needed By |
|---|---|---|---|
| OQ-01 | Should language change be synced to both users, or is it local? | Sankar | Before Phase 2 |
| OQ-02 | Should chat messages persist if a user refreshes mid-session? | Sankar | Before Phase 3 |
| OQ-03 | What is the max allowed execution time for Piston? (default: 3s) | Sankar | Before Phase 4 |
| OQ-04 | Should the room ID be auto-generated always, or let users type custom IDs? | Sankar | Before Phase 1 |
| OQ-05 | Should we show "Interviewer" / "Candidate" labels, or let users type their name? | Sankar | Before Phase 3 |

---

*End of Specification — CodeCall v1.0*
