# Plan: WatchTogether — Synchronized Watch Party App

## Vision

A browser app where a group of friends watch the same video in perfect sync
while seeing each other on video. One person is the "host" who controls
playback (play, pause, seek) — everyone else's player follows automatically.

Think: Netflix Party / Teleparty, but self-hosted and open.

---

## What Carries Over from Current Project

| Existing piece | Role in WatchTogether |
|----------------|----------------------|
| `server/server.js` | Same signaling server — add 4 new Socket.IO events for playback sync |
| `VideoCall.jsx` logic | Reused — video grid shrinks to a side strip |
| `socket.js` singleton | Same pattern |
| Room join / leave flow | Same — room ID shared with friends via link |
| Mute / video toggle | Same controls |

---

## MVP Feature Set

| # | Feature | Priority |
|---|---------|----------|
| 1 | Video call overlay while watching (existing) | MVP |
| 2 | Video player (YouTube embed or local MP4 file) | MVP |
| 3 | Host controls: Play / Pause / Seek synced to all watchers | MVP |
| 4 | Join sync: new joiner jumps to current timestamp automatically | MVP |
| 5 | Text chat sidebar (reactions + messages) | MVP |
| 6 | Room link sharing (copy link button) | MVP |
| 7 | Host badge + host transfer | MVP |
| 8 | Emoji reactions (float up over the video) | V2 |
| 9 | Queue / playlist (add next video) | V2 |
| 10 | Vote to skip | V2 |
| 11 | Subtitles sync | V2 |
| 12 | Auth / login | V2 |

---

## Tech Stack Additions

| Addition | Package | Why |
|----------|---------|-----|
| YouTube player | `react-youtube` | YouTube iframe API wrapped in React |
| Styling | Tailwind CSS | Fix KI-001, needed for layout |
| Local video support | HTML5 `<video>` | No package needed — browser-native |

No database needed for MVP — session state lives on the server in memory.

---

## New Folder Structure

```
watchtogether/
├── CLAUDE.md
├── devkit/
├── server/
│   └── server.js          ← add 4 new socket events for playback sync
└── client/
    └── src/
        ├── App.js
        ├── utils/
        │   └── socket.js
        └── components/
            ├── WatchRoom.jsx        ← new root layout (video player + sidebar)
            ├── VideoPlayer.jsx      ← new — YouTube or local video with sync logic
            ├── VideoStrip.jsx       ← new — compact vertical webcam strip
            ├── ChatPanel.jsx        ← new — text chat + emoji reactions
            ├── HostControls.jsx     ← new — play/pause/seek bar (host only)
            └── Video.jsx            ← existing (finally implemented)
```

---

## Screen Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  WatchTogether  [Room: xyz-456]  [Copy Link]         [Leave]    │
├───────────────────────────────────────────┬─────────────────────┤
│                                           │   WEBCAM STRIP      │
│                                           │  ┌──────────────┐   │
│          VIDEO PLAYER                     │  │   You  🎙️    │   │
│          (YouTube / MP4)                  │  └──────────────┘   │
│                                           │  ┌──────────────┐   │
│                                           │  │  Friend 1    │   │
│                                           │  └──────────────┘   │
│                                           │  ┌──────────────┐   │
│                                           │  │  Friend 2    │   │
│                                           │  └──────────────┘   │
├───────────────────────────────────────────┤                     │
│  HOST CONTROLS:  ⏮  ⏪  ▶  ⏩  ⏭  ──●──  │─────────────────────┤
│  [YouTube URL or Upload Video]            │      CHAT           │
│                                           │  😂 lol             │
│                                           │  great scene!       │
│                                           │  [Message...] [😊]  │
└───────────────────────────────────────────┴─────────────────────┘
```

---

## New Socket.IO Events Required

### Playback Sync Events (Client → Server → All room members)

#### `playback-play`
```js
// Host clicks play
socket.emit('playback-play', { roomId, currentTime })

// Server relays to all others:
socket.to(roomId).emit('playback-play', { currentTime, from: socket.id })
```

#### `playback-pause`
```js
socket.emit('playback-pause', { roomId, currentTime })
socket.to(roomId).emit('playback-pause', { currentTime, from: socket.id })
```

#### `playback-seek`
```js
// Host drags the seek bar
socket.emit('playback-seek', { roomId, currentTime })
socket.to(roomId).emit('playback-seek', { currentTime, from: socket.id })
```

#### `playback-state` (Server → new joiner only)
```js
// New user joins — server asks host for current state
socket.to(hostSocketId).emit('request-state', { requesterId: socket.id })

// Host replies
socket.emit('playback-state', { to: requesterId, currentTime, isPlaying, videoUrl })

// Server forwards to requester
io.to(to).emit('playback-state', { currentTime, isPlaying, videoUrl })
```

#### `chat-message`
```js
socket.emit('chat-message', { roomId, text, senderName })
socket.to(roomId).emit('chat-message', { text, senderName, timestamp })
```

#### `set-video`
```js
// Host sets a new video URL
socket.emit('set-video', { roomId, videoUrl, videoType }) // videoType: 'youtube' | 'mp4'
socket.to(roomId).emit('set-video', { videoUrl, videoType })
```

### Server State Additions

```js
// Add to server.js alongside existing `rooms` object:
const roomPlayback = {};
// roomPlayback[roomId] = {
//   hostId: socket.id,
//   currentTime: 0,
//   isPlaying: false,
//   videoUrl: null,
//   videoType: null
// }
```

---

## Implementation Phases

### Phase 0 — Project Setup (Day 1, ~2 hours)
- [ ] Copy current webrtc project as base
- [ ] Install Tailwind CSS (fixes KI-001)
- [ ] Install `react-youtube`
- [ ] Create CLAUDE.md + devkit bootstrap for new project
- [ ] Set up new folder structure

### Phase 1 — Layout Skeleton (Day 1, ~3 hours)
- [ ] Build `WatchRoom.jsx` — main 2-panel layout (player left, sidebar right)
- [ ] Build `VideoStrip.jsx` — vertical webcam strip using existing WebRTC logic
- [ ] Implement `Video.jsx` — reusable webcam card with name label
- [ ] Wire existing room join flow into new layout

### Phase 2 — Video Player (Day 2, ~3 hours)
- [ ] Build `VideoPlayer.jsx` component
- [ ] Support YouTube URLs (via `react-youtube`)
- [ ] Support local MP4 file upload (HTML5 `<video>`)
- [ ] Auto-detect type from URL / file
- [ ] Add URL input field in host controls
- [ ] Emit `set-video` event when host loads a video; others receive and load same video

### Phase 3 — Playback Sync (Day 2, ~4 hours)
- [ ] Build `HostControls.jsx` — custom play/pause/seek bar (shown only to host)
- [ ] On play: emit `playback-play` with currentTime; listeners call `player.seekTo(currentTime)` + `player.playVideo()`
- [ ] On pause: emit `playback-pause`; listeners call `player.pauseVideo()`
- [ ] On seek: emit `playback-seek`; listeners seek to timestamp
- [ ] On new user join: request current state from host, jump to correct timestamp
- [ ] Add drift correction: every 5 seconds, compare local time to host time; if >1.5s off, re-sync silently

### Phase 4 — Chat Panel (Day 3, ~2 hours)
- [ ] Build `ChatPanel.jsx`
- [ ] Add `chat-message` socket event on server
- [ ] Auto-scroll to latest message
- [ ] Show sender + timestamp

### Phase 5 — Host Management (Day 3, ~2 hours)
- [ ] First user to join the room is automatically the host
- [ ] Show host badge on their webcam card
- [ ] Host transfer: host can click another user's card and pass host role
- [ ] If host leaves: transfer to next participant automatically
- [ ] Non-host users see the player controls as disabled / read-only

### Phase 6 — Polish (Day 4, ~4 hours)
- [ ] Copy room link button
- [ ] Sync indicator: small icon shows "In Sync ✅" or "Syncing..."
- [ ] Buffering detection: pause everyone if host is buffering
- [ ] Responsive layout for smaller screens
- [ ] Empty state: "Paste a YouTube link or upload a video to start watching"

---

## Effort Estimate

| Phase | Est. Time |
|-------|-----------|
| Phase 0 — Setup | 2 hours |
| Phase 1 — Layout | 3 hours |
| Phase 2 — Video Player | 3 hours |
| Phase 3 — Playback Sync | 4 hours |
| Phase 4 — Chat | 2 hours |
| Phase 5 — Host Management | 2 hours |
| Phase 6 — Polish | 4 hours |
| **Total** | **~3–4 days** |

---

## Risks & Watch-outs

| Risk | Mitigation |
|------|-----------|
| YouTube API restrictions (autoplay blocked) | User must interact with page first; on sync events, use `seekTo` + `playVideo` only after first interaction |
| Playback drift over time | Drift correction every 5s — if local time deviates >1.5s from host, silently seek |
| Host leaves mid-session | Auto-transfer host role to the next participant in the room |
| Large file upload for local MP4 | Files are NOT transferred over the network — each user loads their own local copy; host syncs only timestamps |
| No TURN server = video calls fail on different networks (KI-002) | Add Twilio TURN or Xirsys before sharing publicly |

---

## Key Design Decision — Local MP4 Strategy

For local video files, **each user loads their own copy of the file**. The host does NOT send the video data to others — only playback timestamps are synced via Socket.IO. This means:

- All participants need the same video file on their own device
- Works great for: family movie night (everyone downloads the same file)
- Not great for: sharing a video only you have

This is intentional — sending large video files peer-to-peer via DataChannel is complex. Keep it simple for MVP.

---

## V2 Features (after MVP is working)

- Emoji reactions (float up over the video when clicked)
- Vote to pause / vote to rewind 30s
- Queue / playlist (add next video while current is playing)
- Screen share as the "video" source (watch someone's screen together)
- Subtitles file (.srt) sync — host uploads, everyone sees same subtitles
- Public rooms discovery page
- Auth + watch history
