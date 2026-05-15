# Claude Instructions for webrtc_full_project

## ALWAYS READ FIRST

Before doing any task in this project, read these files in order:

1. [devkit/PROJECT.md](devkit/PROJECT.md) — What this project is, stack, folder structure
2. [devkit/ARCHITECTURE.md](devkit/ARCHITECTURE.md) — System design, signaling flow, component map
3. [devkit/SETUP.md](devkit/SETUP.md) — How to install and run both server and client
4. [devkit/SERVER_DOCS.md](devkit/SERVER_DOCS.md) — Socket.IO events, server env vars
5. [devkit/CLIENT_DOCS.md](devkit/CLIENT_DOCS.md) — React components, WebRTC logic, state/refs map
6. [devkit/KNOWN_ISSUES.md](devkit/KNOWN_ISSUES.md) — Current gaps, bugs, TODOs
7. [devkit/CHANGELOG.md](devkit/CHANGELOG.md) — Full history of all tasks done in this project

## ALWAYS WRITE AFTER

After completing any task (feature, fix, refactor, config change, etc.), append an entry to [devkit/CHANGELOG.md](devkit/CHANGELOG.md) using the format defined in that file.

If the task changes architecture, components, events, or setup steps — also update the relevant devkit doc file.

## Working Rules

- Server runs on port **5001**, client on port **3000**
- Server entry point: `server/server.js`
- Client entry point: `client/src/components/VideoCall.jsx` (all WebRTC logic lives here)
- `client/src/components/Video.jsx` is currently empty — it is a planned but unbuilt sub-component
- Tailwind CSS class names are used in JSX but Tailwind is NOT installed — those classes have no effect
- No TURN server is configured — calls will fail across strict NAT in production
- No authentication or room access control exists
