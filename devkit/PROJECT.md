# Project Overview

## What It Is

A full-stack **WebRTC video calling application** that enables real-time peer-to-peer video and audio calls between multiple browser users sharing a room ID.

Built as a learning/demo project to show how WebRTC P2P connections are established using a Socket.IO signaling server.

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Signaling Server | Node.js + Express + Socket.IO | Express 4.18, Socket.IO 4.7 |
| Client UI | React | 18.2 |
| Client socket | socket.io-client | 4.7 |
| Client routing/IDs | uuid | 9.0 |
| Config | dotenv | 16.3 |

## Folder Structure

```
webrtc_full_project/
├── CLAUDE.md                  ← Claude reads this first every session
├── devkit/                    ← All documentation and changelogs live here
│   ├── PROJECT.md             ← This file — project overview and stack
│   ├── ARCHITECTURE.md        ← System design, signaling flow, component tree
│   ├── SETUP.md               ← Installation and run instructions
│   ├── SERVER_DOCS.md         ← Socket.IO events reference, server env vars
│   ├── CLIENT_DOCS.md         ← React components, WebRTC state/refs, call flow
│   ├── KNOWN_ISSUES.md        ← Bugs, gaps, TODOs, production limitations
│   └── CHANGELOG.md           ← Full task and change history
├── server/
│   ├── server.js              ← Signaling server (single file, ~90 lines)
│   ├── package.json
│   └── .env.example
└── client/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js           ← React root render
        ├── index.css          ← Global styles
        ├── App.js             ← Root component (header + VideoCall)
        ├── utils/
        │   └── socket.js      ← Singleton socket.io-client (lazy connect)
        └── components/
            ├── VideoCall.jsx  ← All WebRTC logic (main component ~280 lines)
            └── Video.jsx      ← Placeholder — currently empty, not yet built
```

## What the App Does

1. User opens the app in a browser, types a room ID, and clicks "Join Room"
2. The browser captures camera and microphone via `getUserMedia`
3. The client connects to the signaling server and joins the named room
4. WebRTC peer connections are established between all users in the same room
5. Video and audio stream directly between browsers (P2P — not through the server)
6. Controls: mute/unmute audio, toggle video on/off, leave call

## Current Limitations (see KNOWN_ISSUES.md for full list)

- No TURN server → fails across strict NAT/firewalls
- No authentication or room access control
- Tailwind CSS class names used in JSX but Tailwind is not installed
- `Video.jsx` component is empty/unbuilt
