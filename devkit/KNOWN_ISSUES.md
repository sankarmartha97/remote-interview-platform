# Known Issues, Gaps & TODOs

This file tracks all known problems, missing features, and future work items.
Update this file when issues are fixed or new issues are discovered.

---

## Active Issues

### KI-001 — Tailwind CSS classes have no effect
- **File:** `client/src/components/VideoCall.jsx`
- **Problem:** JSX uses Tailwind utility classes (`flex`, `grid-cols-2`, `bg-blue-500`, etc.) but Tailwind is not installed. All layout and styling from those classes is silently ignored.
- **Impact:** UI layout is broken — videos appear unstyled.
- **Fix options:**
  - Install Tailwind CSS (`npm install -D tailwindcss postcss autoprefixer` + config)
  - Or replace Tailwind classes with inline styles or CSS modules
- **Status:** Open

### KI-002 — No TURN server configured
- **File:** `client/src/components/VideoCall.jsx` (ICE_CONFIG)
- **Problem:** Only a Google STUN server is configured. STUN works for users on the same network or behind simple NAT, but fails for users behind symmetric NAT or corporate firewalls.
- **Impact:** Calls will fail between users on different networks in production.
- **Fix:** Add a TURN server entry to `ICE_CONFIG.iceServers`:
  ```js
  { urls: 'turn:your-turn-server.com', username: '...', credential: '...' }
  ```
  Free options: use Twilio TURN, Xirsys, or self-host coturn.
- **Status:** Open

### KI-003 — Video.jsx component is empty
- **File:** `client/src/components/Video.jsx`
- **Problem:** The file exists but contains only 1 line (empty). It was intended to be a reusable remote video card component but was never implemented.
- **Impact:** None currently (VideoCall.jsx renders remote videos inline). Will matter when refactoring the video grid.
- **Fix:** Implement as a component that accepts `stream`, `label`, and renders `<video>` + name overlay.
- **Status:** Open / planned

### KI-004 — No room access control or authentication
- **File:** `server/server.js`
- **Problem:** Any user can join any room by knowing (or guessing) the room ID. No passwords, no invite links, no authentication.
- **Impact:** Not suitable for private calls.
- **Fix:** Add room passwords or JWT-based auth to the `join-room` handler.
- **Status:** Open / planned

### KI-005 — Errors shown via browser alert()
- **File:** `client/src/components/VideoCall.jsx:79`
- **Problem:** When `getUserMedia` fails, the app calls `alert('Please allow camera and microphone access')`.
- **Impact:** Poor UX — browser alerts are intrusive and not styled.
- **Fix:** Replace with an inline error state displayed in the UI.
- **Status:** Open

### KI-006 — In-memory room state lost on server restart
- **File:** `server/server.js` (`const rooms = {}`)
- **Problem:** Room membership is stored in a plain JS object. Server restart clears all rooms — any connected clients will be in a broken state.
- **Impact:** Clients don't know the server restarted; they remain "in" a room that no longer exists on the server.
- **Fix for dev:** Not critical — just rejoin.
- **Fix for production:** Add a reconnection flow, or use Redis for room state.
- **Status:** Acceptable for demo, open for production

### KI-007 — Multi-tab same-browser issue
- **Problem:** Testing with two tabs in the same Chrome window may not grant camera/mic to the second tab.
- **Workaround:** Use two different browsers (e.g. Chrome + Firefox) or an incognito window.
- **Status:** Browser limitation, no fix needed

---

## Fixed Issues

_(None yet — add entries here when issues above are resolved)_

---

## Future Feature Ideas

| ID | Feature | Notes |
|----|---------|-------|
| F-001 | Screen sharing | Use `getDisplayMedia()` and replace video track on the peer connection |
| F-002 | Text chat | Add a Socket.IO `message` event + UI sidebar |
| F-003 | Participant count display | Server can emit room size; show it in the UI |
| F-004 | Reconnection handling | Auto-rejoin if socket disconnects unexpectedly |
| F-005 | Recording | Use `MediaRecorder` API on the local stream |
| F-006 | Responsive mobile layout | Fix the video grid for small screens |
