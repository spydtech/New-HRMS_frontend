// // src/hooks/useWebRTC.js
// import { useCallback, useEffect, useRef, useState } from "react";

// const ICE_SERVERS = [
//   { urls: "stun:stun.l.google.com:19302" },
//   { urls: "stun:stun1.l.google.com:19302" },
//   // ─── For restrictive corporate / carrier-grade NAT networks add TURN:
//   // {
//   //   urls: "turn:your.turn.server:3478",
//   //   username: "user",
//   //   credential: "pass",
//   // },
// ];

// const readUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}");
//   } catch {
//     return {};
//   }
// };

// export default function useWebRTC({ userId, token, wsBase }) {
//   // callState: idle | calling | ringing | connected | ended | unavailable
//   const [callState, setCallState] = useState("idle");
//   const [incomingCall, setIncomingCall] = useState(null); // { from, fromName, sdp }
//   const [localStream, setLocalStream] = useState(null);
//   const [remoteStream, setRemoteStream] = useState(null);
//   const [muted, setMuted] = useState(false);
//   const [cameraOff, setCameraOff] = useState(false);
//   const [peerName, setPeerName] = useState("");

//   const wsRef = useRef(null);
//   const pcRef = useRef(null);
//   const localStreamRef = useRef(null);
//   const peerIdRef = useRef(null);
//   const pendingOfferRef = useRef(null);
//   const iceBufferRef = useRef([]);
//   const callStateRef = useRef("idle");

//   // keep a ref in sync so async callbacks see current value
//   useEffect(() => {
//     callStateRef.current = callState;
//   }, [callState]);

//   // ---- helpers ----
//   const send = (msg) => {
//     const ws = wsRef.current;
//     if (ws && ws.readyState === WebSocket.OPEN) {
//       ws.send(JSON.stringify(msg));
//     }
//   };

//   const cleanupPeer = useCallback(() => {
//     if (pcRef.current) {
//       try {
//         pcRef.current.close();
//       } catch {}
//       pcRef.current = null;
//     }
//     if (localStreamRef.current) {
//       localStreamRef.current.getTracks().forEach((t) => t.stop());
//       localStreamRef.current = null;
//     }
//     setLocalStream(null);
//     setRemoteStream(null);
//     setMuted(false);
//     setCameraOff(false);
//     iceBufferRef.current = [];
//   }, []);

//   const createPeer = useCallback(async (peerId) => {
//     const stream = await navigator.mediaDevices.getUserMedia({
//       video: true,
//       audio: true,
//     });
//     localStreamRef.current = stream;
//     setLocalStream(stream);

//     const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
//     pcRef.current = pc;

//     stream.getTracks().forEach((track) => pc.addTrack(track, stream));

//     pc.ontrack = (evt) => {
//       if (evt.streams && evt.streams[0]) {
//         setRemoteStream(evt.streams[0]);
//       }
//     };

//     pc.onicecandidate = (evt) => {
//       if (evt.candidate) {
//         send({ type: "ice", to: peerId, candidate: evt.candidate.toJSON() });
//       }
//     };

//     pc.onconnectionstatechange = () => {
//       const s = pc.connectionState;
//       if (s === "connected") setCallState("connected");
//       if (s === "failed") {
//         // hard failure — notify peer and tear down
//         send({ type: "end", to: peerId });
//         cleanupPeer();
//         setCallState("ended");
//         setTimeout(() => setCallState("idle"), 1500);
//       }
//     };

//     return pc;
//   }, [cleanupPeer]);

//   const flushIce = useCallback(async () => {
//     const pc = pcRef.current;
//     if (!pc) return;
//     for (const c of iceBufferRef.current) {
//       try {
//         await pc.addIceCandidate(c);
//       } catch {}
//     }
//     iceBufferRef.current = [];
//   }, []);

//   // ---- signal handler ----
//   const handleSignal = useCallback(
//     async (msg) => {
//       const { type, from } = msg;
//       if (!type || !from) return;

//       if (type === "offer") {
//         // If already in a call, auto-reject with "busy"
//         if (callStateRef.current !== "idle") {
//           send({ type: "reject", to: from, reason: "busy" });
//           return;
//         }
//         pendingOfferRef.current = msg;
//         peerIdRef.current = from;
//         setIncomingCall({
//           from,
//           fromName: msg.fromName || "Someone",
//           sdp: msg.sdp,
//         });
//         setCallState("ringing");
//         return;
//       }

//       if (type === "answer") {
//         const pc = pcRef.current;
//         if (!pc) return;
//         try {
//           await pc.setRemoteDescription(msg.sdp);
//           await flushIce();
//           setCallState("connected");
//         } catch (err) {
//           console.error("setRemoteDescription(answer) failed", err);
//         }
//         return;
//       }

//       if (type === "ice") {
//         const pc = pcRef.current;
//         if (!pc || !msg.candidate) return;
//         if (pc.remoteDescription && pc.remoteDescription.type) {
//           try {
//             await pc.addIceCandidate(msg.candidate);
//           } catch (err) {
//             console.warn("addIceCandidate failed", err);
//           }
//         } else {
//           // buffer until remote description is set
//           iceBufferRef.current.push(msg.candidate);
//         }
//         return;
//       }

//       if (type === "reject") {
//         cleanupPeer();
//         setCallState("ended");
//         setTimeout(() => setCallState("idle"), 1500);
//         return;
//       }

//       if (type === "end") {
//         cleanupPeer();
//         setCallState("ended");
//         setTimeout(() => setCallState("idle"), 1500);
//         return;
//       }

//       if (type === "unavailable") {
//         cleanupPeer();
//         setCallState("unavailable");
//         setTimeout(() => setCallState("idle"), 2000);
//         return;
//       }
//     },
//     [cleanupPeer, flushIce]
//   );

//   // ---- WebSocket lifecycle ----
//   useEffect(() => {
//     if (!userId || !token || !wsBase) return;
//     const url = `${wsBase}/ws/${userId}?token=${encodeURIComponent(token)}`;
//     let ws;
//     try {
//       ws = new WebSocket(url);
//     } catch (err) {
//       console.error("WebSocket construction failed", err);
//       return;
//     }
//     wsRef.current = ws;

//     ws.onopen = () => console.debug("[webrtc] signaling connected");
//     ws.onerror = (e) => console.warn("[webrtc] signaling error", e);
//     ws.onclose = () => {
//       console.debug("[webrtc] signaling closed");
//       wsRef.current = null;
//     };
//     ws.onmessage = async (evt) => {
//       let msg;
//       try {
//         msg = JSON.parse(evt.data);
//       } catch {
//         return;
//       }
//       await handleSignal(msg);
//     };

//     return () => {
//       try {
//         ws.close();
//       } catch {}
//       wsRef.current = null;
//     };
//   }, [userId, token, wsBase, handleSignal]);

//   // cleanup on unmount
//   useEffect(() => {
//     return () => cleanupPeer();
//   }, [cleanupPeer]);

//   // ---- public API ----
//   const startCall = useCallback(
//     async (peerId, name) => {
//       if (callStateRef.current !== "idle") return;
//       if (!navigator.mediaDevices?.getUserMedia) {
//         throw new Error("Camera/microphone not supported in this browser");
//       }
//       try {
//         peerIdRef.current = peerId;
//         setPeerName(name || "Peer");
//         setCallState("calling");
//         const pc = await createPeer(peerId);
//         const offer = await pc.createOffer();
//         await pc.setLocalDescription(offer);
//         send({
//           type: "offer",
//           to: peerId,
//           sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp },
//           fromName: readUser().name || "",
//         });
//       } catch (err) {
//         cleanupPeer();
//         setCallState("idle");
//         throw err;
//       }
//     },
//     [createPeer, cleanupPeer]
//   );

//   const acceptCall = useCallback(async () => {
//     const offer = pendingOfferRef.current;
//     const from = peerIdRef.current;
//     if (!offer || !from) return;
//     try {
//       setPeerName(offer.fromName || "Caller");
//       const pc = await createPeer(from);
//       await pc.setRemoteDescription(offer.sdp);
//       await flushIce();
//       const answer = await pc.createAnswer();
//       await pc.setLocalDescription(answer);
//       send({
//         type: "answer",
//         to: from,
//         sdp: {
//           type: pc.localDescription.type,
//           sdp: pc.localDescription.sdp,
//         },
//       });
//       setCallState("connected");
//       pendingOfferRef.current = null;
//       setIncomingCall(null);
//     } catch (err) {
//       console.error("acceptCall failed", err);
//       send({ type: "reject", to: from });
//       cleanupPeer();
//       setIncomingCall(null);
//       setCallState("idle");
//     }
//   }, [createPeer, cleanupPeer, flushIce]);

//   const rejectCall = useCallback(() => {
//     const from = peerIdRef.current;
//     if (from) send({ type: "reject", to: from });
//     pendingOfferRef.current = null;
//     setIncomingCall(null);
//     setCallState("idle");
//     cleanupPeer();
//   }, [cleanupPeer]);

//   const endCall = useCallback(() => {
//     const peerId = peerIdRef.current;
//     if (peerId) send({ type: "end", to: peerId });
//     cleanupPeer();
//     setCallState("ended");
//     setTimeout(() => setCallState("idle"), 1000);
//   }, [cleanupPeer]);

//   const toggleMute = useCallback(() => {
//     const stream = localStreamRef.current;
//     if (!stream) return;
//     const audio = stream.getAudioTracks()[0];
//     if (audio) {
//       audio.enabled = !audio.enabled;
//       setMuted(!audio.enabled);
//     }
//   }, []);

//   const toggleCamera = useCallback(() => {
//     const stream = localStreamRef.current;
//     if (!stream) return;
//     const video = stream.getVideoTracks()[0];
//     if (video) {
//       video.enabled = !video.enabled;
//       setCameraOff(!video.enabled);
//     }
//   }, []);

//   return {
//     callState,
//     incomingCall,
//     localStream,
//     remoteStream,
//     muted,
//     cameraOff,
//     peerName,
//     startCall,
//     acceptCall,
//     rejectCall,
//     endCall,
//     toggleMute,
//     toggleCamera,
//   };
// }



// src/hooks/useWebRTC.js
import { useCallback, useEffect, useRef, useState } from "react";

const ICE_SERVERS = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
];

const RING_TIMEOUT_MS = 45000;
const DISCONNECT_GRACE_MS = 5000;

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
};

// ---------------------------------------------------------------------------
// Media acquisition
// ---------------------------------------------------------------------------
const VIDEO_LADDER = [
  {
    video: {
      width: { ideal: 1280 },
      height: { ideal: 720 },
      facingMode: "user",
    },
    audio: { echoCancellation: true, noiseSuppression: true },
  },
  { video: true, audio: true },
  { video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: true },
  { video: false, audio: true },
];

const AUDIO_LADDER = [
  { video: false, audio: { echoCancellation: true, noiseSuppression: true } },
  { video: false, audio: true },
];

const normalizeMediaError = (err) => {
  const name = err?.name || "";
  switch (name) {
    case "NotAllowedError":
    case "PermissionDeniedError":
      return new Error(
        "Camera/microphone permission was denied. Click the padlock → Site settings → allow Camera and Microphone, then reload."
      );
    case "NotFoundError":
    case "DevicesNotFoundError":
      return new Error("No camera or microphone was found on this device.");
    case "NotReadableError":
    case "TrackStartError":
      return new Error(
        "Could not start video source — the camera is already in use by another app or tab. Close Zoom/Teams/OBS/other browser tabs using the camera, then try again."
      );
    case "OverconstrainedError":
    case "ConstraintNotSatisfiedError":
      return new Error("Your camera does not support the requested resolution.");
    case "SecurityError":
      return new Error(
        "Camera/microphone access is blocked. The page must be served over HTTPS (or localhost)."
      );
    case "AbortError":
      return new Error(
        "The camera could not be started. Try disconnecting and reconnecting the device."
      );
    default:
      return new Error(
        `Could not start media${name ? ` (${name})` : ""}. ` +
          "Close other apps that may be using the camera and try again."
      );
  }
};

async function acquireLocalStream(prevRef, { video = true } = {}) {
  if (prevRef?.current) {
    prevRef.current.getTracks().forEach((t) => {
      try {
        t.stop();
      } catch {}
    });
    prevRef.current = null;
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error(
      "Camera/microphone access is not available. Use HTTPS or localhost."
    );
  }

  const ladder = video ? VIDEO_LADDER : AUDIO_LADDER;
  let lastErr = null;
  for (const constraints of ladder) {
    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (err) {
      lastErr = err;
      if (
        err?.name === "NotAllowedError" ||
        err?.name === "PermissionDeniedError" ||
        err?.name === "SecurityError"
      ) {
        throw normalizeMediaError(err);
      }
    }
  }
  throw normalizeMediaError(lastErr);
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
export default function useWebRTC({ userId, token, wsBase }) {
  // callState: idle | calling | ringing | connected | ended | unavailable | no-answer | failed
  const [callState, setCallState] = useState("idle");
  const [signalingState, setSignalingState] = useState("idle");
  const [callType, setCallType] = useState("video");
  const [incomingCall, setIncomingCall] = useState(null);
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [peerName, setPeerName] = useState("");
  const [mediaError, setMediaError] = useState("");

  const wsRef = useRef(null);
  const pcRef = useRef(null);
  const localStreamRef = useRef(null);
  const peerIdRef = useRef(null);
  const pendingOfferRef = useRef(null);
  const iceBufferRef = useRef([]);
  const callStateRef = useRef("idle");
  const inCallRef = useRef(false);
  const handleSignalRef = useRef(null);
  const callTimerRef = useRef(null);
  const disconnectTimerRef = useRef(null);

  useEffect(() => {
    callStateRef.current = callState;
  }, [callState]);

  const send = useCallback((msg) => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    try {
      ws.send(JSON.stringify(msg));
      return true;
    } catch {
      return false;
    }
  }, []);

  const cleanupPeer = useCallback(() => {
    clearTimeout(callTimerRef.current);
    callTimerRef.current = null;
    clearTimeout(disconnectTimerRef.current);
    disconnectTimerRef.current = null;

    if (pcRef.current) {
      try {
        pcRef.current.close();
      } catch {}
      pcRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => {
        try {
          t.stop();
        } catch {}
      });
      localStreamRef.current = null;
    }
    setLocalStream(null);
    setRemoteStream(null);
    setMuted(false);
    setCameraOff(false);
    setIncomingCall(null);
    pendingOfferRef.current = null;
    iceBufferRef.current = [];
    inCallRef.current = false;
  }, []);

  const createPeer = useCallback(
    async (peerId, { video = true } = {}) => {
      let stream;
      try {
        stream = await acquireLocalStream(localStreamRef, { video });
      } catch (err) {
        setMediaError(err.message);
        throw err;
      }
      setMediaError("");
      localStreamRef.current = stream;
      setLocalStream(stream);

      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
      pcRef.current = pc;

      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      pc.ontrack = (evt) => {
        if (pcRef.current !== pc) return;
        if (evt.streams && evt.streams[0]) {
          setRemoteStream(evt.streams[0]);
        } else if (evt.track) {
          setRemoteStream(new MediaStream([evt.track]));
        }
      };

      pc.onicecandidate = (evt) => {
        if (pcRef.current !== pc) return;
        if (evt.candidate) {
          const ok = send({
            type: "ice",
            to: peerId,
            candidate: evt.candidate.toJSON(),
          });
          if (!ok) {
            console.warn(
              "[webrtc] failed to send ICE candidate — signaling closed"
            );
          }
        }
      };

      let terminated = false;
      pc.onconnectionstatechange = () => {
        if (pcRef.current !== pc) return;
        const s = pc.connectionState;
        console.debug("[webrtc] pc state:", s);
        if (s === "connected") {
          clearTimeout(disconnectTimerRef.current);
          disconnectTimerRef.current = null;
          setCallState("connected");
          return;
        }
        if (s === "disconnected") {
          clearTimeout(disconnectTimerRef.current);
          disconnectTimerRef.current = setTimeout(() => {
            if (terminated || pcRef.current !== pc) return;
            if (pc.connectionState === "connected") return;
            terminated = true;
            send({ type: "end", to: peerId, reason: "disconnected" });
            cleanupPeer();
            setCallState("failed");
            setTimeout(() => setCallState("idle"), 3000);
          }, DISCONNECT_GRACE_MS);
          return;
        }
        if (s === "failed") {
          if (terminated) return;
          terminated = true;
          clearTimeout(disconnectTimerRef.current);
          disconnectTimerRef.current = null;
          send({ type: "end", to: peerId, reason: "failed" });
          cleanupPeer();
          setCallState("failed");
          setTimeout(() => setCallState("idle"), 3000);
        }
      };

      return pc;
    },
    [cleanupPeer, send]
  );

  const flushIce = useCallback(async () => {
    const pc = pcRef.current;
    if (!pc || !pc.remoteDescription) return;
    for (const c of iceBufferRef.current) {
      try {
        await pc.addIceCandidate(c);
      } catch (err) {
        console.warn("[webrtc] addIceCandidate failed:", err);
      }
    }
    iceBufferRef.current = [];
  }, []);

  const handleSignal = useCallback(
    async (msg) => {
      const { type, from } = msg;
      if (!type || !from) return;

      // ----- OFFER -----
      if (type === "offer") {
        if (callStateRef.current !== "idle") {
          send({ type: "reject", to: from, reason: "busy" });
          return;
        }
        const incomingType = msg.callType === "audio" ? "audio" : "video";
        pendingOfferRef.current = msg;
        peerIdRef.current = from;
        iceBufferRef.current = []; // clear before receiving this offer's ICE
        setCallType(incomingType);
        setIncomingCall({
          from,
          fromName: msg.fromName || "Someone",
          sdp: msg.sdp,
          callType: incomingType,
        });
        setCallState("ringing");

        clearTimeout(callTimerRef.current);
        callTimerRef.current = setTimeout(() => {
          if (callStateRef.current === "ringing") {
            send({ type: "reject", to: from, reason: "timeout" });
            cleanupPeer();
            setCallState("ended");
            setTimeout(() => setCallState("idle"), 1000);
          }
        }, RING_TIMEOUT_MS);
        return;
      }

      // ----- ANSWER -----
      if (type === "answer") {
        const pc = pcRef.current;
        if (!pc) {
          cleanupPeer();
          setCallState("failed");
          setTimeout(() => setCallState("idle"), 3000);
          return;
        }
        clearTimeout(callTimerRef.current);
        callTimerRef.current = null;
        try {
          await pc.setRemoteDescription(msg.sdp);
          await flushIce();
          setCallState("connected");
        } catch (err) {
          console.error("setRemoteDescription(answer) failed", err);
          send({ type: "end", to: from });
          cleanupPeer();
          setCallState("failed");
          setTimeout(() => setCallState("idle"), 3000);
        }
        return;
      }

      // ----- ICE -----
      if (type === "ice") {
        if (!msg.candidate) return;
        const pc = pcRef.current;
        if (!pc || !pc.remoteDescription) {
          iceBufferRef.current.push(msg.candidate);
          return;
        }
        try {
          await pc.addIceCandidate(msg.candidate);
        } catch (err) {
          console.warn("[webrtc] addIceCandidate failed:", err);
        }
        return;
      }

      // ----- REJECT / END (peer declined or hung up or timed out) -----
      if (type === "reject" || type === "end") {
        const reason = msg.reason || (type === "reject" ? "declined" : "ended");
        console.debug("[webrtc] peer", type, "reason:", reason);
        const wasCalling = callStateRef.current === "calling";
        cleanupPeer();
        if (wasCalling && reason === "timeout") {
          setCallState("no-answer");
          setTimeout(() => setCallState("idle"), 3000);
        } else if (wasCalling) {
          setCallState("ended");
          setTimeout(() => setCallState("idle"), 1500);
        } else {
          setCallState("ended");
          setTimeout(() => setCallState("idle"), 1500);
        }
        return;
      }

      // ----- UNAVAILABLE (server tells us peer is offline) -----
      if (type === "unavailable") {
        cleanupPeer();
        setCallState("unavailable");
        setTimeout(() => setCallState("idle"), 2500);
        return;
      }
    },
    [cleanupPeer, flushIce, send]
  );

  useEffect(() => {
    handleSignalRef.current = handleSignal;
  }, [handleSignal]);

  // ---- WebSocket lifecycle with reconnect ----
  useEffect(() => {
    if (!userId || !token || !wsBase) return;

    let closed = false;
    let ws = null;
    let retryTimer = null;
    let backoff = 2000;
    const MAX_BACKOFF = 30000;

    const connect = () => {
      if (closed) return;
      setSignalingState("connecting");
      const url = `${wsBase}/ws/${userId}?token=${encodeURIComponent(token)}`;
      try {
        ws = new WebSocket(url);
      } catch (err) {
        console.error("WebSocket construction failed", err);
        retryTimer = setTimeout(connect, backoff);
        return;
      }
      wsRef.current = ws;

      ws.onopen = () => {
        if (closed) {
          try {
            ws.close();
          } catch {}
          return;
        }
        backoff = 2000;
        setSignalingState("open");
        console.debug("[webrtc] signaling connected");
      };

      ws.onerror = () => {};

      ws.onclose = () => {
        if (closed) return;
        setSignalingState("closed");
        wsRef.current = null;
        console.debug("[webrtc] signaling closed — retrying in", backoff);
        retryTimer = setTimeout(connect, backoff);
        backoff = Math.min(backoff * 2, MAX_BACKOFF);
      };

      ws.onmessage = async (evt) => {
        let msg;
        try {
          msg = JSON.parse(evt.data);
        } catch {
          return;
        }
        await handleSignalRef.current?.(msg);
      };
    };

    connect();

    return () => {
      closed = true;
      clearTimeout(retryTimer);
      try {
        ws?.close();
      } catch {}
      wsRef.current = null;
      setSignalingState("idle");
    };
  }, [userId, token, wsBase]);

  useEffect(() => {
    return () => cleanupPeer();
  }, [cleanupPeer]);

  const startCall = useCallback(
    async (peerId, name, { callType: cType = "video" } = {}) => {
      if (inCallRef.current) return;
      if (callStateRef.current !== "idle") return;
      if (signalingState !== "open") {
        throw new Error(
          "Signaling channel is not connected. Please wait and retry."
        );
      }

      inCallRef.current = true;
      try {
        peerIdRef.current = peerId;
        iceBufferRef.current = [];
        setPeerName(name || "Peer");
        setCallType(cType);
        setCallState("calling");
        setMediaError("");

        const pc = await createPeer(peerId, { video: cType === "video" });
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        const ok = send({
          type: "offer",
          to: peerId,
          sdp: {
            type: pc.localDescription.type,
            sdp: pc.localDescription.sdp,
          },
          fromName: readUser().name || "",
          callType: cType,
        });
        if (!ok) {
          throw new Error(
            "Could not reach the peer — signaling channel closed."
          );
        }

        // Ring timeout — caller gives up if peer never answers
        clearTimeout(callTimerRef.current);
        callTimerRef.current = setTimeout(() => {
          if (callStateRef.current === "calling") {
            console.debug("[webrtc] ring timeout — no answer");
            send({ type: "end", to: peerId, reason: "no-answer" });
            cleanupPeer();
            setCallState("no-answer");
            setTimeout(() => setCallState("idle"), 3000);
          }
        }, RING_TIMEOUT_MS);
      } catch (err) {
        cleanupPeer();
        setCallState("idle");
        throw err;
      }
    },
    [createPeer, cleanupPeer, send, signalingState]
  );

  const acceptCall = useCallback(async () => {
    const offer = pendingOfferRef.current;
    const from = peerIdRef.current;
    if (!offer || !from) return;

    inCallRef.current = true;
    clearTimeout(callTimerRef.current);
    callTimerRef.current = null;

    try {
      setPeerName(offer.fromName || "Caller");
      setMediaError("");

      const pc = await createPeer(from, {
        video: offer.callType !== "audio",
      });
      await pc.setRemoteDescription(offer.sdp);
      await flushIce();
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);

      const ok = send({
        type: "answer",
        to: from,
        sdp: {
          type: pc.localDescription.type,
          sdp: pc.localDescription.sdp,
        },
      });
      if (!ok) {
        throw new Error("Could not send answer — signaling channel closed.");
      }

      setCallState("connected");
      pendingOfferRef.current = null;
      setIncomingCall(null);
    } catch (err) {
      console.error("acceptCall failed", err);
      send({ type: "reject", to: from });
      cleanupPeer();
      setCallState("idle");
      setMediaError(err?.message || "Could not answer the call.");
    }
  }, [createPeer, cleanupPeer, flushIce, send]);

  const rejectCall = useCallback(() => {
    const from = peerIdRef.current;
    if (from) send({ type: "reject", to: from, reason: "declined" });
    cleanupPeer();
    setCallState("idle");
  }, [cleanupPeer, send]);

  const endCall = useCallback(() => {
    const peerId = peerIdRef.current;
    if (peerId) send({ type: "end", to: peerId, reason: "hangup" });
    cleanupPeer();
    setCallState("ended");
    setTimeout(() => setCallState("idle"), 1000);
  }, [cleanupPeer, send]);

  const toggleMute = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const audio = stream.getAudioTracks()[0];
    if (audio) {
      audio.enabled = !audio.enabled;
      setMuted(!audio.enabled);
    }
  }, []);

  const toggleCamera = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const video = stream.getVideoTracks()[0];
    if (video) {
      video.enabled = !video.enabled;
      setCameraOff(!video.enabled);
    }
  }, []);

  return {
    callState,
    signalingState,
    callType,
    incomingCall,
    localStream,
    remoteStream,
    muted,
    cameraOff,
    peerName,
    mediaError,
    startCall,
    acceptCall,
    rejectCall,
    endCall,
    toggleMute,
    toggleCamera,
  };
}