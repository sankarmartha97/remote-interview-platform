import { io } from 'socket.io-client';
const SIGNALING_SERVER_URL = process.env.REACT_APP_SIGNALING_URL || 'http://localhost:5001';
export const socket = io(SIGNALING_SERVER_URL, {autoConnect: false});