# Client Documentation

## Entry Points

| File | Purpose |
|------|---------|
| `src/index.js` | React root — mounts `<App>` into `#root` div |
| `src/App.js` | Root component — renders page header + `<VideoCall>` |
| `src/utils/socket.js` | Exports a single socket.io-client instance |
| `src/components/VideoCall.jsx` | **All WebRTC logic lives here** (~280 lines) |
| `src/components/Video.jsx` | Currently empty — planned remote video sub-component |
| `src/index.css` | Minimal global styles (Inter font, video grid, card) |

## socket.js — The Socket Singleton

```js
import { io } from 'socket.io-client';
const SIGNALING_SERVER_URL = process.env.REACT_APP_SIGNALING_URL || 'http://localhost:5001';
export const socket = io(SIGNALING_SERVER_URL, { autoConnect: false });
```

- `autoConnect: false` means the socket does NOT connect on import.
- The socket connects only when `socket.connect()` is called (inside `joinRoom()`).
- This prevents a rogue connection on page load before the user clicks Join.
- The same instance is shared across the whole app (singleton pattern).

## VideoCall.jsx — Full Reference

### State

| Variable | Initial | Description |
|----------|---------|-------------|
| `roomId` | `'demo-room'` | Room ID the user types in the input field |
| `joined` | `false` | Controls which UI is shown (pre-join form vs in-call view) |
| `localStream` | `null` | `MediaStream` from `getUserMedia`. Set on join, cleared on leave. |
| `muted` | `false` | Whether local audio tracks are disabled |
| `videoOff` | `false` | Whether local video tracks are disabled |
| `participants` | `[]` | List of remote socket IDs. Drives the remote video grid. |

### Refs

| Ref | Type | Description |
|-----|------|-------------|
| `localVideoRef` | `React.useRef` | DOM ref to the local `<video>` element. `srcObject` is set directly. |
| `peersRef` | `useRef({})` | Map of `socketId → RTCPeerConnection`. Mutated directly, no re-render on change. |
| `remoteStreamsRef` | `useRef({})` | Map of `socketId → MediaStream`. Set when `pc.ontrack` fires. |

Refs are used (instead of state) for `peersRef` and `remoteStreamsRef` because peer connections and streams need to be accessed synchronously inside async callbacks — state updates are async and batched.

### Key Functions

#### `joinRoom()`
1. Calls `navigator.mediaDevices.getUserMedia({ video: true, audio: true })`
2. Sets `localVideoRef.current.srcObject` to the captured stream
3. Saves stream to `localStream` state
4. Calls `socket.connect()` then `socket.emit('join-room', { roomId })`
5. Sets `joined = true`

#### `leaveRoom()`
1. Closes and deletes all `RTCPeerConnection` objects in `peersRef`
2. Stops all tracks in `localStream` and clears it
3. Emits `leave-room` to server
4. Calls `socket.disconnect()`
5. Resets `joined`, `participants`

#### `toggleMute()`
Toggles `enabled` on every audio track in `localStream`. Does NOT stop/remove the track — just silences it. Updates `muted` state.

#### `toggleVideo()`
Toggles `enabled` on every video track in `localStream`. Updates `videoOff` state.

#### `createPeerConnection(remoteId)`
Creates and configures a new `RTCPeerConnection`:
1. Adds all local tracks from `localStream` to the peer connection
2. `onicecandidate` → emits `ice-candidate` to server targeting `remoteId`
3. `ontrack` → saves the incoming stream to `remoteStreamsRef.current[remoteId]`, then calls `setParticipants(...)` with the same array to force a re-render so video elements pick up the new `srcObject`
4. `onconnectionstatechange` → if `failed/disconnected/closed` → calls `removePeer(remoteId)`
5. Stores result in `peersRef.current[remoteId]`

#### `createOfferForParticipant(participantId)`
Called for **each existing participant** when a new user joins:
1. Calls `createPeerConnection(participantId)`
2. `pc.createOffer()` → `pc.setLocalDescription(offer)`
3. Emits `offer` to server targeting `participantId`

#### `handleOffer(from, offer)`
Called when the local user receives an offer from a remote peer:
1. Creates a peer connection if one doesn't exist for `from`
2. `pc.setRemoteDescription(offer)`
3. `pc.createAnswer()` → `pc.setLocalDescription(answer)`
4. Emits `answer` to server targeting `from`

#### `removePeer(userId)`
Closes the `RTCPeerConnection` for `userId` and deletes both the peer and stream from the refs.

### Socket Event Listeners (registered in `useEffect` on mount)

| Event | Handler |
|-------|---------|
| `connect` | Logs socket ID |
| `all-participants` | For each existing participant → `createOfferForParticipant(id)` |
| `user-joined` | Adds `userId` to `participants` state (waits for incoming offer) |
| `offer` | Calls `handleOffer(from, offer)` |
| `answer` | Calls `pc.setRemoteDescription(answer)` on the matching peer |
| `ice-candidate` | Calls `pc.addIceCandidate(candidate)` on the matching peer |
| `user-left` | Calls `removePeer(userId)`, removes from `participants` |

Cleanup: `socket.off()` removes all listeners on component unmount.

### UI Rendering Logic

```
joined === false  →  Show pre-join form (roomId input + Join button)
joined === true   →  Show in-call view:
                       - Local video (localVideoRef)
                       - Remote videos (participants.map → ref sets srcObject)
                       - Controls (Mute, Video, Leave)
```

Remote video `ref` callback pattern:
```jsx
ref={(ref) => {
  if (ref && remoteStreamsRef.current[participantId]) {
    ref.srcObject = remoteStreamsRef.current[participantId];
  }
}}
```
This re-runs every time `participants` state changes, which is how new streams get attached to `<video>` elements after `ontrack` fires.

### ICE Server Config

```js
const ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }
  ]
};
```

Defined at the top of `VideoCall.jsx`. To add TURN support, add entries to `iceServers`.

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_SIGNALING_URL` | `http://localhost:5001` | Signaling server URL. Set in `client/.env` for prod. |

## CSS Notes

`index.css` provides minimal global styles. The JSX in `VideoCall.jsx` uses Tailwind CSS utility class names (e.g. `flex`, `grid-cols-2`, `bg-blue-500`) **but Tailwind is not installed**. These classes currently have no effect. Either install Tailwind or replace with inline styles / CSS modules.
