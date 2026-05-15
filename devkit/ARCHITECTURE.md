# Architecture

## High-Level System Design

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser A                               │
│  React App (port 3000)                                          │
│  ┌─────────────┐   getUserMedia()  ┌──────────────────────────┐ │
│  │  VideoCall  │ ◄──────────────── │ Camera + Microphone      │ │
│  │  .jsx       │                   └──────────────────────────┘ │
│  └──────┬──────┘                                                │
│         │ socket.io-client                                      │
└─────────┼───────────────────────────────────────────────────────┘
          │ (signaling only — SDP offers/answers + ICE candidates)
          ▼
┌─────────────────────────────────────────────────────────────────┐
│              Node.js Signaling Server (port 5001)               │
│              server/server.js                                   │
│  Socket.IO rooms: { roomId → Set<socketId> }                    │
└─────────────────────────────────────────────────────────────────┘
          │
          │ (same signaling channel)
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                         Browser B                               │
│  React App (port 3000)                                          │
└─────────────────────────────────────────────────────────────────┘
          
          ▲──────────────────────────────────────────────────────▲
          │         WebRTC P2P (after signaling completes)       │
          │         Video + Audio stream directly between        │
          │         browsers — does NOT go through the server    │
```

## Signaling Flow (Sequence Diagram)

```
User A (joins first)          Server              User B (joins second)
        │                        │                        │
        │──── join-room ────────►│                        │
        │◄─── all-participants ──│ (empty list)           │
        │                        │                        │
        │                        │◄─── join-room ─────────│
        │◄─── user-joined ───────│                        │
        │                        │──── all-participants ──►│ ([A's socketId])
        │                        │                        │
        │◄── offer (from B) ─────│◄─── offer (to A) ──────│ (B creates offer for A)
        │                        │                        │
        │──── answer (to B) ─────►──── answer (from A) ──►│
        │                        │                        │
        │◄─── ice-candidate ─────│◄─── ice-candidate ─────│
        │──── ice-candidate ─────►──── ice-candidate ─────►│
        │                        │                        │
        │◄═══════════ WebRTC P2P connection established ══►│
        │              (video/audio now flows direct)      │
```

### Key Ordering Note (server.js lines 41-53)

The server sends `user-joined` to existing users **before** adding the new user to the `rooms` set. This means when User B joins:
- Existing users (A) get `user-joined` with B's ID → they wait for an offer
- B gets `all-participants` with A's ID → B creates the offer
- B is the **offer initiator** for all pre-existing participants

## Client Component Tree

```
index.js
└── App.js
    ├── <header> (title)
    └── VideoCall.jsx  ← all logic lives here
        ├── <video ref=localVideoRef />     (local camera feed)
        ├── participants.map(id =>
        │     <video ref=(sets srcObject from remoteStreamsRef[id]) />
        │   )
        └── Controls: Mute | Video Toggle | Leave Call
```

## State and Refs in VideoCall.jsx

| Name | Type | Description |
|------|------|-------------|
| `localVideoRef` | `useRef` | DOM ref to the local `<video>` element |
| `peersRef` | `useRef({})` | Map of `socketId → RTCPeerConnection`. One entry per remote user. |
| `remoteStreamsRef` | `useRef({})` | Map of `socketId → MediaStream`. Populated when `ontrack` fires. |
| `roomId` | state `string` | Room ID typed by the user. Default: `'demo-room'` |
| `joined` | state `bool` | Whether the user has joined a room |
| `localStream` | state `MediaStream` | The local camera+mic stream from getUserMedia |
| `muted` | state `bool` | Whether local audio is disabled |
| `videoOff` | state `bool` | Whether local video is disabled |
| `participants` | state `string[]` | Array of remote socket IDs in the room |

## RTCPeerConnection Lifecycle

```
createPeerConnection(remoteId)
  ├── new RTCPeerConnection({ iceServers: [STUN] })
  ├── localStream.getTracks() → pc.addTrack() (adds local video+audio)
  ├── pc.onicecandidate → emit('ice-candidate', { to: remoteId, candidate })
  ├── pc.ontrack → remoteStreamsRef.current[remoteId] = stream; setParticipants(...)
  ├── pc.onconnectionstatechange → if failed/disconnected/closed → removePeer()
  └── stored in peersRef.current[remoteId]
```

## ICE Configuration

```js
const ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }
    // TURN servers needed for production (see KNOWN_ISSUES.md)
  ]
};
```

## Socket Singleton Pattern

`client/src/utils/socket.js` exports a single socket instance created with `autoConnect: false`. The socket only connects when the user explicitly clicks "Join Room" (calls `socket.connect()`). This prevents premature connections on page load.
