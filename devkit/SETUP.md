# Setup & Running

## Prerequisites

- Node.js >= 16
- npm >= 8
- A browser with camera and microphone (Chrome or Firefox recommended)

## Installation

### Server

```bash
cd server
npm install
```

### Client

```bash
cd client
npm install
```

## Environment Configuration

### Server

Copy `.env.example` to `.env` and adjust if needed:

```bash
cp server/.env.example server/.env
```

Default values:

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5001` | Port the signaling server listens on |
| `CORS_ORIGIN` | `*` | Allowed origin for CORS. In production set to your client URL e.g. `http://localhost:3000` |

### Client

Create `client/.env` if you need to change the server URL:

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_SIGNALING_URL` | `http://localhost:5001` | URL of the signaling server |

## Running in Development

Open two terminals:

**Terminal 1 — Server:**
```bash
cd server
npm start
# Output: Signaling server listening on 5001
```

**Terminal 2 — Client:**
```bash
cd client
npm start
# Opens http://localhost:3000 in browser
```

## Testing Locally with Multiple Users

Open `http://localhost:3000` in **two different browser tabs or windows** (or two different browsers). Both must be on the same machine or same network and able to reach the server.

1. In both tabs, type the same room ID (default is `demo-room`)
2. Click **Join Room** in both tabs
3. Allow camera and microphone access when prompted
4. The two tabs should show each other's video

## Building Client for Production

```bash
cd client
npm run build
```

Outputs to `client/build/`. Serve this static folder behind a web server (nginx, Apache, or `serve`).

## Deployment Notes

- The signaling server must be accessible to all clients — deploy it on a public server or use a service like Railway, Render, or Heroku.
- Set `CORS_ORIGIN` to your client's production URL.
- Set `REACT_APP_SIGNALING_URL` in the client build environment to the deployed server URL.
- For calls to work across different networks (not just LAN), you **must** add a TURN server (see KNOWN_ISSUES.md).
