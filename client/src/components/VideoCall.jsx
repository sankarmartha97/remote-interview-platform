import React, { useEffect, useRef, useState } from 'react';
import { socket } from '../utils/socket';
import { v4 as uuid } from 'uuid';

const ICE_CONFIG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }
    // Add TURN servers here for production
  ]
};

export default function VideoCall() {
  const localVideoRef = useRef(null);
  const peersRef = useRef({}); // map userId -> RTCPeerConnection
  const remoteStreamsRef = useRef({}); // userId -> MediaStream
  const [roomId, setRoomId] = useState('demo-room');
  const [joined, setJoined] = useState(false);
  const [localStream, setLocalStream] = useState(null);
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    // configure socket but don't auto connect until join
    socket.on('connect', () => console.log('socket connected', socket.id));

    socket.on('all-participants', ({ participants }) => {
      console.log('existing participants', participants);
      participants.forEach(async (id) => await createOfferForParticipant(id));
      setParticipants((p) => Array.from(new Set([...p, ...participants])));
    });

    socket.on('user-joined', ({ userId }) => {
      console.log('user-joined', userId);
      setParticipants((p) => Array.from(new Set([...p, userId])));
    });

    socket.on('offer', async ({ from, offer }) => {
      await handleOffer(from, offer);
    });

    socket.on('answer', async ({ from, answer }) => {
      const pc = peersRef.current[from];
      if (!pc) return console.warn('No peer for answer from', from);
      await pc.setRemoteDescription(answer);
    });

    socket.on('ice-candidate', async ({ from, candidate }) => {
      const pc = peersRef.current[from];
      if (!pc) return;
      try {
        await pc.addIceCandidate(candidate);
      } catch (err) {
        console.warn('Error adding remote ice candidate', err);
      }
    });

    socket.on('user-left', ({ userId }) => {
      console.log('user-left', userId);
      removePeer(userId);
      setParticipants((p) => p.filter(id => id !== userId));
    });

    return () => {
      socket.off();
    };
  }, []);

  const joinRoom = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localVideoRef.current.srcObject = stream;
      setLocalStream(stream);

      socket.connect();
      socket.emit('join-room', { roomId });
      setJoined(true);
    } catch (err) {
      console.error('Could not get user media', err);
      alert('Please allow camera and microphone access');
    }
  };

  const leaveRoom = () => {
    // close all peer connections
    Object.keys(peersRef.current).forEach((id) => {
      try { 
        peersRef.current[id].close(); 
      } catch (e) {
        console.warn('Error closing peer connection', e);
      }
      delete peersRef.current[id];
    });

    // stop local stream
    if (localStream) {
      localStream.getTracks().forEach(t => t.stop());
      setLocalStream(null);
    }

    socket.emit('leave-room', { roomId });
    socket.disconnect();
    setJoined(false);
    setParticipants([]);
  };

  const toggleMute = () => {
    if (!localStream) return;
    localStream.getAudioTracks().forEach(t => t.enabled = !t.enabled);
    setMuted(!muted);
  };

  const toggleVideo = () => {
    if (!localStream) return;
    localStream.getVideoTracks().forEach(t => t.enabled = !t.enabled);
    setVideoOff(!videoOff);
  };

  const createPeerConnection = (remoteId) => {
    const pc = new RTCPeerConnection(ICE_CONFIG);

    // add local tracks
    if (localStream) {
      localStream.getTracks().forEach(track => pc.addTrack(track, localStream));
    }

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit('ice-candidate', { to: remoteId, candidate: event.candidate });
      }
    };

    pc.ontrack = (event) => {
      console.log('ontrack from', remoteId, event.streams);
      const [stream] = event.streams;
      remoteStreamsRef.current[remoteId] = stream;
      // force re-render by updating participants state
      setParticipants((p) => Array.from(new Set([...p])));
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'failed' || 
          pc.connectionState === 'disconnected' || 
          pc.connectionState === 'closed') {
        removePeer(remoteId);
      }
    };

    peersRef.current[remoteId] = pc;
    return pc;
  };

  const createOfferForParticipant = async (participantId) => {
    // create pc and make offer
    const pc = createPeerConnection(participantId);
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit('offer', { to: participantId, offer: pc.localDescription });
    } catch (err) {
      console.error('Error creating offer', err);
    }
  };

  const handleOffer = async (from, offer) => {
    let pc = peersRef.current[from];
    if (!pc) {
      pc = createPeerConnection(from);
    }

    try {
      await pc.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      socket.emit('answer', { to: from, answer: pc.localDescription });
    } catch (err) {
      console.error('Error handling offer', err);
    }
  };

  const removePeer = (userId) => {
    if (peersRef.current[userId]) {
      try {
        peersRef.current[userId].close();
      } catch (e) {
        console.warn('Error closing peer connection', e);
      }
      delete peersRef.current[userId];
    }
    if (remoteStreamsRef.current[userId]) {
      delete remoteStreamsRef.current[userId];
    }
  };

  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Video Call</h1>
      
      {!joined ? (
        <div className="flex flex-col items-center space-y-4">
          <input
            type="text"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            placeholder="Enter room ID"
            className="p-2 border rounded"
          />
          <button
            onClick={joinRoom}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Join Room
          </button>
        </div>
      ) : (
        <div className="w-full max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Local Video */}
            <div className="relative bg-black rounded-lg overflow-hidden">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                You {muted ? '🔇' : '🔊'} {videoOff ? '📷❌' : '📷'}
              </div>
            </div>

            {/* Remote Videos */}
            {participants.map((participantId) => (
              <div key={participantId} className="relative bg-black rounded-lg overflow-hidden">
                <video
                  key={participantId}
                  ref={(ref) => {
                    if (ref && remoteStreamsRef.current[participantId]) {
                      ref.srcObject = remoteStreamsRef.current[participantId];
                    }
                  }}
                  autoPlay
                  playsInline
                  className="w-full h-auto"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2">
                  User {participantId.substring(0, 6)}
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="flex justify-center space-x-4 mt-4">
            <button
              onClick={toggleMute}
              className={`p-3 rounded-full ${muted ? 'bg-red-500' : 'bg-gray-200'}`}
              title={muted ? 'Unmute' : 'Mute'}
            >
              {muted ? '🔇' : '🔊'}
            </button>
            <button
              onClick={toggleVideo}
              className={`p-3 rounded-full ${videoOff ? 'bg-red-500' : 'bg-gray-200'}`}
              title={videoOff ? 'Turn on video' : 'Turn off video'}
            >
              {videoOff ? '📷❌' : '📷'}
            </button>
            <button
              onClick={leaveRoom}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Leave Call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}