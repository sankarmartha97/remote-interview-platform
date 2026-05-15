# Server Documentation

## What the Signaling Server Does

The server is a **message relay only**. It never processes, stores, or handle any audio/video data. Its sole job is to forward WebRTC negotiation messages between browsers so they can establish a direct P2P connection.

After signaling completes, all media flows directly between browsers — the server is no longer involved.

## Entry Point

`server/server.js` (~90 lines, single file)

## Stack

- **Express** — HTTP server (single GET `/` health check endpoint)
- **Socket.IO** — WebSocket-based real-time messaging
- **dotenv** — Loads `.env` into `process.env`
- **cors** — Handles CORS headers for cross-origin browser connections

## Room State

```js
const rooms = {};
// rooms[roomId] = Set of socket IDs currently in that room
```

In-memory only. Resets on server restart. No database.

## Socket.IO Events Reference

### Incoming Events (server listens for these)

#### `join-room`
Payload: `{ roomId: string }`

1. Socket joins the Socket.IO room `roomId`
2. Reads current participants from `rooms[roomId]`
3. Emits `user-joined` to all **existing** sockets in the room
4. Adds the new socket ID to `rooms[roomId]`
5. Emits `all-participants` back to the **joining** socket only

```js
// What gets emitted:
socket.to(roomId).emit('user-joined', { userId: socket.id });
socket.emit('all-participants', { participants: [...existingIds] });
```

#### `offer`
Payload: `{ to: string, offer: RTCSessionDescriptionInit }`

Relays an SDP offer to a specific socket.

```js
io.to(to).emit('offer', { from: socket.id, offer });
```

#### `answer`
Payload: `{ to: string, answer: RTCSessionDescriptionInit }`

Relays an SDP answer to a specific socket.

```js
io.to(to).emit('answer', { from: socket.id, answer });
```

#### `ice-candidate`
Payload: `{ to: string, candidate: RTCIceCandidateInit }`

Relays an ICE candidate to a specific socket.

```js
io.to(to).emit('ice-candidate', { from: socket.id, candidate });
```

#### `leave-room`
Payload: `{ roomId: string }`

1. Socket leaves the Socket.IO room
2. Removes socket ID from `rooms[roomId]`
3. Broadcasts `user-left` to remaining participants

```js
socket.to(roomId).emit('user-left', { userId: socket.id });
```

#### `disconnect` (built-in Socket.IO event)
No payload.

Fires when a socket drops (browser closed, network lost).
Scans all rooms, removes the socket, broadcasts `user-left` to any affected room.

### Outgoing Events (server emits these)

| Event | Sent To | Payload | When |
|-------|---------|---------|------|
| `all-participants` | joining socket only | `{ participants: string[] }` | After join-room |
| `user-joined` | existing room members | `{ userId: string }` | After join-room |
| `offer` | target socket | `{ from: string, offer: RTCSessionDescriptionInit }` | Relay of offer |
| `answer` | target socket | `{ from: string, answer: RTCSessionDescriptionInit }` | Relay of answer |
| `ice-candidate` | target socket | `{ from: string, candidate: RTCIceCandidateInit }` | Relay of ICE |
| `user-left` | remaining room members | `{ userId: string }` | On leave or disconnect |

## Environment Variables

| Variable | Default | Required | Description |
|----------|---------|----------|-------------|
| `PORT` | `5001` | No | HTTP/WS listen port |
| `CORS_ORIGIN` | `*` | No (dev) / Yes (prod) | Allowed CORS origin. Set to client URL in production. |

## HTTP Endpoints

| Method | Path | Response |
|--------|------|----------|
| `GET` | `/` | `200 WebRTC signaling server running` (health check) |
