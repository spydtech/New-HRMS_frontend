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



// // src/hooks/useWebRTC.js
// import { useCallback, useEffect, useRef, useState } from "react";

// const ICE_SERVERS = [
//   { urls: "stun:stun.l.google.com:19302" },
//   { urls: "stun:stun1.l.google.com:19302" },
// ];

// const RING_TIMEOUT_MS = 45000;
// const DISCONNECT_GRACE_MS = 5000;

// const readUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}");
//   } catch {
//     return {};
//   }
// };

// // ---------------------------------------------------------------------------
// // Media acquisition
// // ---------------------------------------------------------------------------
// const VIDEO_LADDER = [
//   {
//     video: {
//       width: { ideal: 1280 },
//       height: { ideal: 720 },
//       facingMode: "user",
//     },
//     audio: { echoCancellation: true, noiseSuppression: true },
//   },
//   { video: true, audio: true },
//   { video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: true },
//   { video: false, audio: true },
// ];

// const AUDIO_LADDER = [
//   { video: false, audio: { echoCancellation: true, noiseSuppression: true } },
//   { video: false, audio: true },
// ];

// const normalizeMediaError = (err) => {
//   const name = err?.name || "";
//   switch (name) {
//     case "NotAllowedError":
//     case "PermissionDeniedError":
//       return new Error(
//         "Camera/microphone permission was denied. Click the padlock → Site settings → allow Camera and Microphone, then reload."
//       );
//     case "NotFoundError":
//     case "DevicesNotFoundError":
//       return new Error("No camera or microphone was found on this device.");
//     case "NotReadableError":
//     case "TrackStartError":
//       return new Error(
//         "Could not start video source — the camera is already in use by another app or tab. Close Zoom/Teams/OBS/other browser tabs using the camera, then try again."
//       );
//     case "OverconstrainedError":
//     case "ConstraintNotSatisfiedError":
//       return new Error("Your camera does not support the requested resolution.");
//     case "SecurityError":
//       return new Error(
//         "Camera/microphone access is blocked. The page must be served over HTTPS (or localhost)."
//       );
//     case "AbortError":
//       return new Error(
//         "The camera could not be started. Try disconnecting and reconnecting the device."
//       );
//     default:
//       return new Error(
//         `Could not start media${name ? ` (${name})` : ""}. ` +
//           "Close other apps that may be using the camera and try again."
//       );
//   }
// };

// async function acquireLocalStream(prevRef, { video = true } = {}) {
//   if (prevRef?.current) {
//     prevRef.current.getTracks().forEach((t) => {
//       try {
//         t.stop();
//       } catch {}
//     });
//     prevRef.current = null;
//   }
//   if (!navigator.mediaDevices?.getUserMedia) {
//     throw new Error(
//       "Camera/microphone access is not available. Use HTTPS or localhost."
//     );
//   }

//   const ladder = video ? VIDEO_LADDER : AUDIO_LADDER;
//   let lastErr = null;
//   for (const constraints of ladder) {
//     try {
//       return await navigator.mediaDevices.getUserMedia(constraints);
//     } catch (err) {
//       lastErr = err;
//       if (
//         err?.name === "NotAllowedError" ||
//         err?.name === "PermissionDeniedError" ||
//         err?.name === "SecurityError"
//       ) {
//         throw normalizeMediaError(err);
//       }
//     }
//   }
//   throw normalizeMediaError(lastErr);
// }

// // ---------------------------------------------------------------------------
// // Hook
// // ---------------------------------------------------------------------------
// export default function useWebRTC({ userId, token, wsBase }) {
//   // callState: idle | calling | ringing | connected | ended | unavailable | no-answer | failed
//   const [callState, setCallState] = useState("idle");
//   const [signalingState, setSignalingState] = useState("idle");
//   const [callType, setCallType] = useState("video");
//   const [incomingCall, setIncomingCall] = useState(null);
//   const [localStream, setLocalStream] = useState(null);
//   const [remoteStream, setRemoteStream] = useState(null);
//   const [muted, setMuted] = useState(false);
//   const [cameraOff, setCameraOff] = useState(false);
//   const [peerName, setPeerName] = useState("");
//   const [mediaError, setMediaError] = useState("");

//   const wsRef = useRef(null);
//   const pcRef = useRef(null);
//   const localStreamRef = useRef(null);
//   const peerIdRef = useRef(null);
//   const pendingOfferRef = useRef(null);
//   const iceBufferRef = useRef([]);
//   const callStateRef = useRef("idle");
//   const inCallRef = useRef(false);
//   const handleSignalRef = useRef(null);
//   const callTimerRef = useRef(null);
//   const disconnectTimerRef = useRef(null);

//   useEffect(() => {
//     callStateRef.current = callState;
//   }, [callState]);

//   const send = useCallback((msg) => {
//     const ws = wsRef.current;
//     if (!ws || ws.readyState !== WebSocket.OPEN) return false;
//     try {
//       ws.send(JSON.stringify(msg));
//       return true;
//     } catch {
//       return false;
//     }
//   }, []);

//   const cleanupPeer = useCallback(() => {
//     clearTimeout(callTimerRef.current);
//     callTimerRef.current = null;
//     clearTimeout(disconnectTimerRef.current);
//     disconnectTimerRef.current = null;

//     if (pcRef.current) {
//       try {
//         pcRef.current.close();
//       } catch {}
//       pcRef.current = null;
//     }
//     if (localStreamRef.current) {
//       localStreamRef.current.getTracks().forEach((t) => {
//         try {
//           t.stop();
//         } catch {}
//       });
//       localStreamRef.current = null;
//     }
//     setLocalStream(null);
//     setRemoteStream(null);
//     setMuted(false);
//     setCameraOff(false);
//     setIncomingCall(null);
//     pendingOfferRef.current = null;
//     iceBufferRef.current = [];
//     inCallRef.current = false;
//   }, []);

//   const createPeer = useCallback(
//     async (peerId, { video = true } = {}) => {
//       let stream;
//       try {
//         stream = await acquireLocalStream(localStreamRef, { video });
//       } catch (err) {
//         setMediaError(err.message);
//         throw err;
//       }
//       setMediaError("");
//       localStreamRef.current = stream;
//       setLocalStream(stream);

//       const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
//       pcRef.current = pc;

//       stream.getTracks().forEach((track) => pc.addTrack(track, stream));

//       pc.ontrack = (evt) => {
//         if (pcRef.current !== pc) return;
//         if (evt.streams && evt.streams[0]) {
//           setRemoteStream(evt.streams[0]);
//         } else if (evt.track) {
//           setRemoteStream(new MediaStream([evt.track]));
//         }
//       };

//       pc.onicecandidate = (evt) => {
//         if (pcRef.current !== pc) return;
//         if (evt.candidate) {
//           const ok = send({
//             type: "ice",
//             to: peerId,
//             candidate: evt.candidate.toJSON(),
//           });
//           if (!ok) {
//             console.warn(
//               "[webrtc] failed to send ICE candidate — signaling closed"
//             );
//           }
//         }
//       };

//       let terminated = false;
//       pc.onconnectionstatechange = () => {
//         if (pcRef.current !== pc) return;
//         const s = pc.connectionState;
//         console.debug("[webrtc] pc state:", s);
//         if (s === "connected") {
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = null;
//           setCallState("connected");
//           return;
//         }
//         if (s === "disconnected") {
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = setTimeout(() => {
//             if (terminated || pcRef.current !== pc) return;
//             if (pc.connectionState === "connected") return;
//             terminated = true;
//             send({ type: "end", to: peerId, reason: "disconnected" });
//             cleanupPeer();
//             setCallState("failed");
//             setTimeout(() => setCallState("idle"), 3000);
//           }, DISCONNECT_GRACE_MS);
//           return;
//         }
//         if (s === "failed") {
//           if (terminated) return;
//           terminated = true;
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = null;
//           send({ type: "end", to: peerId, reason: "failed" });
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//         }
//       };

//       return pc;
//     },
//     [cleanupPeer, send]
//   );

//   const flushIce = useCallback(async () => {
//     const pc = pcRef.current;
//     if (!pc || !pc.remoteDescription) return;
//     for (const c of iceBufferRef.current) {
//       try {
//         await pc.addIceCandidate(c);
//       } catch (err) {
//         console.warn("[webrtc] addIceCandidate failed:", err);
//       }
//     }
//     iceBufferRef.current = [];
//   }, []);

//   const handleSignal = useCallback(
//     async (msg) => {
//       const { type, from } = msg;
//       if (!type || !from) return;

//       // ----- OFFER -----
//       if (type === "offer") {
//         if (callStateRef.current !== "idle") {
//           send({ type: "reject", to: from, reason: "busy" });
//           return;
//         }
//         const incomingType = msg.callType === "audio" ? "audio" : "video";
//         pendingOfferRef.current = msg;
//         peerIdRef.current = from;
//         iceBufferRef.current = []; // clear before receiving this offer's ICE
//         setCallType(incomingType);
//         setIncomingCall({
//           from,
//           fromName: msg.fromName || "Someone",
//           sdp: msg.sdp,
//           callType: incomingType,
//         });
//         setCallState("ringing");

//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = setTimeout(() => {
//           if (callStateRef.current === "ringing") {
//             send({ type: "reject", to: from, reason: "timeout" });
//             cleanupPeer();
//             setCallState("ended");
//             setTimeout(() => setCallState("idle"), 1000);
//           }
//         }, RING_TIMEOUT_MS);
//         return;
//       }

//       // ----- ANSWER -----
//       if (type === "answer") {
//         const pc = pcRef.current;
//         if (!pc) {
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//           return;
//         }
//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = null;
//         try {
//           await pc.setRemoteDescription(msg.sdp);
//           await flushIce();
//           setCallState("connected");
//         } catch (err) {
//           console.error("setRemoteDescription(answer) failed", err);
//           send({ type: "end", to: from });
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//         }
//         return;
//       }

//       // ----- ICE -----
//       if (type === "ice") {
//         if (!msg.candidate) return;
//         const pc = pcRef.current;
//         if (!pc || !pc.remoteDescription) {
//           iceBufferRef.current.push(msg.candidate);
//           return;
//         }
//         try {
//           await pc.addIceCandidate(msg.candidate);
//         } catch (err) {
//           console.warn("[webrtc] addIceCandidate failed:", err);
//         }
//         return;
//       }

//       // ----- REJECT / END (peer declined or hung up or timed out) -----
//       if (type === "reject" || type === "end") {
//         const reason = msg.reason || (type === "reject" ? "declined" : "ended");
//         console.debug("[webrtc] peer", type, "reason:", reason);
//         const wasCalling = callStateRef.current === "calling";
//         cleanupPeer();
//         if (wasCalling && reason === "timeout") {
//           setCallState("no-answer");
//           setTimeout(() => setCallState("idle"), 3000);
//         } else if (wasCalling) {
//           setCallState("ended");
//           setTimeout(() => setCallState("idle"), 1500);
//         } else {
//           setCallState("ended");
//           setTimeout(() => setCallState("idle"), 1500);
//         }
//         return;
//       }

//       // ----- UNAVAILABLE (server tells us peer is offline) -----
//       if (type === "unavailable") {
//         cleanupPeer();
//         setCallState("unavailable");
//         setTimeout(() => setCallState("idle"), 2500);
//         return;
//       }
//     },
//     [cleanupPeer, flushIce, send]
//   );

//   useEffect(() => {
//     handleSignalRef.current = handleSignal;
//   }, [handleSignal]);

//   // ---- WebSocket lifecycle with reconnect ----
//   useEffect(() => {
//     if (!userId || !token || !wsBase) return;

//     let closed = false;
//     let ws = null;
//     let retryTimer = null;
//     let backoff = 2000;
//     const MAX_BACKOFF = 30000;

//     const connect = () => {
//       if (closed) return;
//       setSignalingState("connecting");
//       const url = `${wsBase}/ws/${userId}?token=${encodeURIComponent(token)}`;
//       try {
//         ws = new WebSocket(url);
//       } catch (err) {
//         console.error("WebSocket construction failed", err);
//         retryTimer = setTimeout(connect, backoff);
//         return;
//       }
//       wsRef.current = ws;

//       ws.onopen = () => {
//         if (closed) {
//           try {
//             ws.close();
//           } catch {}
//           return;
//         }
//         backoff = 2000;
//         setSignalingState("open");
//         console.debug("[webrtc] signaling connected");
//       };

//       ws.onerror = () => {};

//       ws.onclose = () => {
//         if (closed) return;
//         setSignalingState("closed");
//         wsRef.current = null;
//         console.debug("[webrtc] signaling closed — retrying in", backoff);
//         retryTimer = setTimeout(connect, backoff);
//         backoff = Math.min(backoff * 2, MAX_BACKOFF);
//       };

//       ws.onmessage = async (evt) => {
//         let msg;
//         try {
//           msg = JSON.parse(evt.data);
//         } catch {
//           return;
//         }
//         await handleSignalRef.current?.(msg);
//       };
//     };

//     connect();

//     return () => {
//       closed = true;
//       clearTimeout(retryTimer);
//       try {
//         ws?.close();
//       } catch {}
//       wsRef.current = null;
//       setSignalingState("idle");
//     };
//   }, [userId, token, wsBase]);

//   useEffect(() => {
//     return () => cleanupPeer();
//   }, [cleanupPeer]);

//   const startCall = useCallback(
//     async (peerId, name, { callType: cType = "video" } = {}) => {
//       if (inCallRef.current) return;
//       if (callStateRef.current !== "idle") return;
//       if (signalingState !== "open") {
//         throw new Error(
//           "Signaling channel is not connected. Please wait and retry."
//         );
//       }

//       inCallRef.current = true;
//       try {
//         peerIdRef.current = peerId;
//         iceBufferRef.current = [];
//         setPeerName(name || "Peer");
//         setCallType(cType);
//         setCallState("calling");
//         setMediaError("");

//         const pc = await createPeer(peerId, { video: cType === "video" });
//         const offer = await pc.createOffer();
//         await pc.setLocalDescription(offer);

//         const ok = send({
//           type: "offer",
//           to: peerId,
//           sdp: {
//             type: pc.localDescription.type,
//             sdp: pc.localDescription.sdp,
//           },
//           fromName: readUser().name || "",
//           callType: cType,
//         });
//         if (!ok) {
//           throw new Error(
//             "Could not reach the peer — signaling channel closed."
//           );
//         }

//         // Ring timeout — caller gives up if peer never answers
//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = setTimeout(() => {
//           if (callStateRef.current === "calling") {
//             console.debug("[webrtc] ring timeout — no answer");
//             send({ type: "end", to: peerId, reason: "no-answer" });
//             cleanupPeer();
//             setCallState("no-answer");
//             setTimeout(() => setCallState("idle"), 3000);
//           }
//         }, RING_TIMEOUT_MS);
//       } catch (err) {
//         cleanupPeer();
//         setCallState("idle");
//         throw err;
//       }
//     },
//     [createPeer, cleanupPeer, send, signalingState]
//   );

//   const acceptCall = useCallback(async () => {
//     const offer = pendingOfferRef.current;
//     const from = peerIdRef.current;
//     if (!offer || !from) return;

//     inCallRef.current = true;
//     clearTimeout(callTimerRef.current);
//     callTimerRef.current = null;

//     try {
//       setPeerName(offer.fromName || "Caller");
//       setMediaError("");

//       const pc = await createPeer(from, {
//         video: offer.callType !== "audio",
//       });
//       await pc.setRemoteDescription(offer.sdp);
//       await flushIce();
//       const answer = await pc.createAnswer();
//       await pc.setLocalDescription(answer);

//       const ok = send({
//         type: "answer",
//         to: from,
//         sdp: {
//           type: pc.localDescription.type,
//           sdp: pc.localDescription.sdp,
//         },
//       });
//       if (!ok) {
//         throw new Error("Could not send answer — signaling channel closed.");
//       }

//       setCallState("connected");
//       pendingOfferRef.current = null;
//       setIncomingCall(null);
//     } catch (err) {
//       console.error("acceptCall failed", err);
//       send({ type: "reject", to: from });
//       cleanupPeer();
//       setCallState("idle");
//       setMediaError(err?.message || "Could not answer the call.");
//     }
//   }, [createPeer, cleanupPeer, flushIce, send]);

//   const rejectCall = useCallback(() => {
//     const from = peerIdRef.current;
//     if (from) send({ type: "reject", to: from, reason: "declined" });
//     cleanupPeer();
//     setCallState("idle");
//   }, [cleanupPeer, send]);

//   const endCall = useCallback(() => {
//     const peerId = peerIdRef.current;
//     if (peerId) send({ type: "end", to: peerId, reason: "hangup" });
//     cleanupPeer();
//     setCallState("ended");
//     setTimeout(() => setCallState("idle"), 1000);
//   }, [cleanupPeer, send]);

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
//     signalingState,
//     callType,
//     incomingCall,
//     localStream,
//     remoteStream,
//     muted,
//     cameraOff,
//     peerName,
//     mediaError,
//     startCall,
//     acceptCall,
//     rejectCall,
//     endCall,
//     toggleMute,
//     toggleCamera,
//   };
// }






// // src/hooks/useWebRTC.js
// import { useCallback, useEffect, useRef, useState } from "react";

// const ICE_SERVERS = [
//   { urls: "stun:stun.l.google.com:19302" },
//   { urls: "stun:stun1.l.google.com:19302" },
// ];

// const RING_TIMEOUT_MS = 45000;
// const DISCONNECT_GRACE_MS = 5000;

// const readUser = () => {
//   try {
//     return JSON.parse(localStorage.getItem("user") || "{}");
//   } catch {
//     return {};
//   }
// };

// const VIDEO_LADDER = [
//   { video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" }, audio: { echoCancellation: true, noiseSuppression: true } },
//   { video: true, audio: true },
//   { video: { width: { ideal: 640 }, height: { ideal: 480 } }, audio: true },
//   { video: false, audio: true },
// ];

// const AUDIO_LADDER = [
//   { video: false, audio: { echoCancellation: true, noiseSuppression: true } },
//   { video: false, audio: true },
// ];

// const normalizeMediaError = (err) => {
//   const name = err?.name || "";
//   switch (name) {
//     case "NotAllowedError":
//     case "PermissionDeniedError":
//       return new Error("Camera/microphone permission was denied. Click the padlock → Site settings → allow Camera and Microphone, then reload.");
//     case "NotFoundError":
//     case "DevicesNotFoundError":
//       return new Error("No camera or microphone was found on this device.");
//     case "NotReadableError":
//     case "TrackStartError":
//       return new Error("Could not start video source — the camera is already in use by another app or tab.");
//     case "OverconstrainedError":
//     case "ConstraintNotSatisfiedError":
//       return new Error("Your camera does not support the requested resolution.");
//     case "SecurityError":
//       return new Error("Camera/microphone access is blocked. The page must be served over HTTPS (or localhost).");
//     case "AbortError":
//       return new Error("The camera could not be started. Try disconnecting and reconnecting the device.");
//     default:
//       return new Error(`Could not start media${name ? ` (${name})` : ""}. Close other apps that may be using the camera and try again.`);
//   }
// };

// async function acquireLocalStream(prevRef, { video = true } = {}) {
//   if (prevRef?.current) {
//     prevRef.current.getTracks().forEach((t) => { try { t.stop(); } catch {} });
//     prevRef.current = null;
//   }
//   if (!navigator.mediaDevices?.getUserMedia) {
//     throw new Error("Camera/microphone access is not available. Use HTTPS or localhost.");
//   }

//   const ladder = video ? VIDEO_LADDER : AUDIO_LADDER;
//   let lastErr = null;
//   for (const constraints of ladder) {
//     try {
//       return await navigator.mediaDevices.getUserMedia(constraints);
//     } catch (err) {
//       lastErr = err;
//       if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError" || err?.name === "SecurityError") {
//         throw normalizeMediaError(err);
//       }
//     }
//   }
//   throw normalizeMediaError(lastErr);
// }

// export default function useWebRTC({ userId, token, wsBase }) {
//   const [callState, setCallState] = useState("idle");
//   const [signalingState, setSignalingState] = useState("idle");
//   const [callType, setCallType] = useState("video");
//   const [incomingCall, setIncomingCall] = useState(null);
//   const [localStream, setLocalStream] = useState(null);
//   const [remoteStream, setRemoteStream] = useState(null);
//   const [muted, setMuted] = useState(false);
//   const [cameraOff, setCameraOff] = useState(false);
//   const [peerName, setPeerName] = useState("");
//   const [mediaError, setMediaError] = useState("");

//   const wsRef = useRef(null);
//   const pcRef = useRef(null);
//   const localStreamRef = useRef(null);
//   const peerIdRef = useRef(null);
//   const pendingOfferRef = useRef(null);
//   const iceBufferRef = useRef([]);
//   const callStateRef = useRef("idle");
//   const inCallRef = useRef(false);
//   const handleSignalRef = useRef(null);
//   const callTimerRef = useRef(null);
//   const disconnectTimerRef = useRef(null);

//   useEffect(() => {
//     callStateRef.current = callState;
//   }, [callState]);

//   const send = useCallback((msg) => {
//     const ws = wsRef.current;
//     if (!ws || ws.readyState !== WebSocket.OPEN) return false;
//     try {
//       ws.send(JSON.stringify(msg));
//       return true;
//     } catch {
//       return false;
//     }
//   }, []);

//   const cleanupPeer = useCallback(() => {
//     clearTimeout(callTimerRef.current);
//     callTimerRef.current = null;
//     clearTimeout(disconnectTimerRef.current);
//     disconnectTimerRef.current = null;

//     if (pcRef.current) {
//       try { pcRef.current.close(); } catch {}
//       pcRef.current = null;
//     }
//     if (localStreamRef.current) {
//       localStreamRef.current.getTracks().forEach((t) => { try { t.stop(); } catch {} });
//       localStreamRef.current = null;
//     }
//     setLocalStream(null);
//     setRemoteStream(null);
//     setMuted(false);
//     setCameraOff(false);
//     setIncomingCall(null);
//     pendingOfferRef.current = null;
//     iceBufferRef.current = [];
//     inCallRef.current = false;
//   }, []);

//   const createPeer = useCallback(
//     async (peerId, { video = true } = {}) => {
//       let stream;
//       try {
//         stream = await acquireLocalStream(localStreamRef, { video });
//       } catch (err) {
//         setMediaError(err.message);
//         throw err;
//       }
//       setMediaError("");
//       localStreamRef.current = stream;
//       setLocalStream(stream);

//       const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
//       pcRef.current = pc;

//       stream.getTracks().forEach((track) => pc.addTrack(track, stream));

//       pc.ontrack = (evt) => {
//         if (pcRef.current !== pc) return;
//         if (evt.streams && evt.streams[0]) {
//           setRemoteStream(evt.streams[0]);
//         } else if (evt.track) {
//           setRemoteStream(new MediaStream([evt.track]));
//         }
//       };

//       pc.onicecandidate = (evt) => {
//         if (pcRef.current !== pc) return;
//         if (evt.candidate) {
//           send({ type: "ice", to: peerId, candidate: evt.candidate.toJSON() });
//         }
//       };

//       let terminated = false;
//       pc.onconnectionstatechange = () => {
//         if (pcRef.current !== pc) return;
//         const s = pc.connectionState;
//         if (s === "connected") {
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = null;
//           setCallState("connected");
//           return;
//         }
//         if (s === "disconnected") {
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = setTimeout(() => {
//             if (terminated || pcRef.current !== pc) return;
//             if (pc.connectionState === "connected") return;
//             terminated = true;
//             send({ type: "end", to: peerId, reason: "disconnected" });
//             cleanupPeer();
//             setCallState("failed");
//             setTimeout(() => setCallState("idle"), 3000);
//           }, DISCONNECT_GRACE_MS);
//           return;
//         }
//         if (s === "failed") {
//           if (terminated) return;
//           terminated = true;
//           clearTimeout(disconnectTimerRef.current);
//           disconnectTimerRef.current = null;
//           send({ type: "end", to: peerId, reason: "failed" });
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//         }
//       };

//       return pc;
//     },
//     [cleanupPeer, send]
//   );

//   const flushIce = useCallback(async () => {
//     const pc = pcRef.current;
//     if (!pc || !pc.remoteDescription) return;
//     for (const c of iceBufferRef.current) {
//       try { await pc.addIceCandidate(c); } catch (err) { console.warn("[webrtc] addIceCandidate failed:", err); }
//     }
//     iceBufferRef.current = [];
//   }, []);

//   const handleSignal = useCallback(
//     async (msg) => {
//       const { type, from } = msg;
//       if (!type || !from) return;

//       if (type === "offer") {
//         if (callStateRef.current !== "idle") {
//           send({ type: "reject", to: from, reason: "busy" });
//           return;
//         }
//         const incomingType = msg.callType === "audio" ? "audio" : "video";
//         pendingOfferRef.current = msg;
//         peerIdRef.current = from;
//         iceBufferRef.current = [];
//         setCallType(incomingType);
//         setIncomingCall({ from, fromName: msg.fromName || "Someone", sdp: msg.sdp, callType: incomingType });
//         setCallState("ringing");

//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = setTimeout(() => {
//           if (callStateRef.current === "ringing") {
//             send({ type: "reject", to: from, reason: "timeout" });
//             cleanupPeer();
//             setCallState("ended");
//             setTimeout(() => setCallState("idle"), 1000);
//           }
//         }, RING_TIMEOUT_MS);
//         return;
//       }

//       if (type === "answer") {
//         const pc = pcRef.current;
//         if (!pc) {
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//           return;
//         }
//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = null;
//         try {
//           await pc.setRemoteDescription(msg.sdp);
//           await flushIce();
//           setCallState("connected");
//         } catch (err) {
//           console.error("setRemoteDescription(answer) failed", err);
//           send({ type: "end", to: from });
//           cleanupPeer();
//           setCallState("failed");
//           setTimeout(() => setCallState("idle"), 3000);
//         }
//         return;
//       }

//       if (type === "ice") {
//         if (!msg.candidate) return;
//         const pc = pcRef.current;
//         if (!pc || !pc.remoteDescription) {
//           iceBufferRef.current.push(msg.candidate);
//           return;
//         }
//         try { await pc.addIceCandidate(msg.candidate); } catch (err) { console.warn("[webrtc] addIceCandidate failed:", err); }
//         return;
//       }

//       if (type === "reject" || type === "end") {
//         const reason = msg.reason || (type === "reject" ? "declined" : "ended");
//         const wasCalling = callStateRef.current === "calling";
//         cleanupPeer();
//         if (wasCalling && reason === "timeout") {
//           setCallState("no-answer");
//           setTimeout(() => setCallState("idle"), 3000);
//         } else {
//           setCallState("ended");
//           setTimeout(() => setCallState("idle"), 1500);
//         }
//         return;
//       }

//       if (type === "unavailable") {
//         cleanupPeer();
//         setCallState("unavailable");
//         setTimeout(() => setCallState("idle"), 2500);
//         return;
//       }
//     },
//     [cleanupPeer, flushIce, send]
//   );

//   useEffect(() => {
//     handleSignalRef.current = handleSignal;
//   }, [handleSignal]);

//   useEffect(() => {
//     if (!userId || !token || !wsBase) return;

//     let closed = false;
//     let ws = null;
//     let retryTimer = null;
//     let backoff = 2000;
//     const MAX_BACKOFF = 30000;

//     const connect = () => {
//       if (closed) return;
//       setSignalingState("connecting");
//       const url = `${wsBase}/ws/${userId}?token=${encodeURIComponent(token)}`;
//       try {
//         ws = new WebSocket(url);
//       } catch (err) {
//         console.error("WebSocket construction failed", err);
//         retryTimer = setTimeout(connect, backoff);
//         return;
//       }
//       wsRef.current = ws;

//       ws.onopen = () => {
//         if (closed) { try { ws.close(); } catch {} return; }
//         backoff = 2000;
//         setSignalingState("open");
//       };

//       ws.onerror = () => {};

//       ws.onclose = () => {
//         if (closed) return;
//         setSignalingState("closed");
//         wsRef.current = null;
//         retryTimer = setTimeout(connect, backoff);
//         backoff = Math.min(backoff * 2, MAX_BACKOFF);
//       };

//       ws.onmessage = async (evt) => {
//         let msg;
//         try { msg = JSON.parse(evt.data); } catch { return; }
//         await handleSignalRef.current?.(msg);
//       };
//     };

//     connect();

//     return () => {
//       closed = true;
//       clearTimeout(retryTimer);
//       try { ws?.close(); } catch {}
//       wsRef.current = null;
//       setSignalingState("idle");
//     };
//   }, [userId, token, wsBase]);

//   useEffect(() => {
//     return () => cleanupPeer();
//   }, [cleanupPeer]);

//   const startCall = useCallback(
//     async (peerId, name, { callType: cType = "video" } = {}) => {
//       if (inCallRef.current) return;
//       if (callStateRef.current !== "idle") return;
//       if (signalingState !== "open") throw new Error("Signaling channel is not connected. Please wait and retry.");

//       inCallRef.current = true;
//       try {
//         peerIdRef.current = peerId;
//         iceBufferRef.current = [];
//         setPeerName(name || "Peer");
//         setCallType(cType);
//         setCallState("calling");
//         setMediaError("");

//         const pc = await createPeer(peerId, { video: cType === "video" });
//         const offer = await pc.createOffer();
//         await pc.setLocalDescription(offer);

//         const ok = send({ type: "offer", to: peerId, sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp }, fromName: readUser().name || "", callType: cType });
//         if (!ok) throw new Error("Could not reach the peer — signaling channel closed.");

//         clearTimeout(callTimerRef.current);
//         callTimerRef.current = setTimeout(() => {
//           if (callStateRef.current === "calling") {
//             send({ type: "end", to: peerId, reason: "no-answer" });
//             cleanupPeer();
//             setCallState("no-answer");
//             setTimeout(() => setCallState("idle"), 3000);
//           }
//         }, RING_TIMEOUT_MS);
//       } catch (err) {
//         cleanupPeer();
//         setCallState("idle");
//         throw err;
//       }
//     },
//     [createPeer, cleanupPeer, send, signalingState]
//   );

//   const acceptCall = useCallback(async () => {
//     const offer = pendingOfferRef.current;
//     const from = peerIdRef.current;
//     if (!offer || !from) return;

//     inCallRef.current = true;
//     clearTimeout(callTimerRef.current);
//     callTimerRef.current = null;

//     try {
//       setPeerName(offer.fromName || "Caller");
//       setMediaError("");

//       const pc = await createPeer(from, { video: offer.callType !== "audio" });
//       await pc.setRemoteDescription(offer.sdp);
//       await flushIce();
//       const answer = await pc.createAnswer();
//       await pc.setLocalDescription(answer);

//       const ok = send({ type: "answer", to: from, sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
//       if (!ok) throw new Error("Could not send answer — signaling channel closed.");

//       setCallState("connected");
//       pendingOfferRef.current = null;
//       setIncomingCall(null);
//     } catch (err) {
//       console.error("acceptCall failed", err);
//       send({ type: "reject", to: from });
//       cleanupPeer();
//       setCallState("idle");
//       setMediaError(err?.message || "Could not answer the call.");
//     }
//   }, [createPeer, cleanupPeer, flushIce, send]);

//   const rejectCall = useCallback(() => {
//     const from = peerIdRef.current;
//     if (from) send({ type: "reject", to: from });
//     cleanupPeer();
//     setCallState("idle");
//     setMediaError("");
//   }, [cleanupPeer, send]);

//   const endCall = useCallback(() => {
//     const peerId = peerIdRef.current;
//     if (peerId) send({ type: "end", to: peerId });
//     cleanupPeer();
//     setCallState("ended");
//     setTimeout(() => setCallState("idle"), 1000);
//   }, [cleanupPeer, send]);

//   const toggleMute = useCallback(() => {
//     const stream = localStreamRef.current;
//     if (!stream) return;
//     const audioTrack = stream.getAudioTracks()[0];
//     if (audioTrack) {
//       audioTrack.enabled = !audioTrack.enabled;
//       setMuted(!audioTrack.enabled);
//     }
//   }, []);

//   const toggleCamera = useCallback(() => {
//     const stream = localStreamRef.current;
//     if (!stream) return;
//     const videoTrack = stream.getVideoTracks()[0];
//     if (videoTrack) {
//       videoTrack.enabled = !videoTrack.enabled;
//       setCameraOff(!videoTrack.enabled);
//     }
//   }, []);

//   return {
//     callState,
//     signalingState,
//     callType,
//     incomingCall,
//     localStream,
//     remoteStream,
//     muted,
//     cameraOff,
//     peerName,
//     mediaError,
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
import { acquireCallMedia } from "./callMedia.mjs";

// Set VITE_TURN_URLS (comma separated), VITE_TURN_USERNAME and VITE_TURN_CREDENTIAL for a private TURN server.
const TURN_URLS = (import.meta.env.VITE_TURN_URLS || "").split(",").map((u) => u.trim()).filter(Boolean);
const TURN_SERVERS = TURN_URLS.length
  ? [{ urls: TURN_URLS, username: import.meta.env.VITE_TURN_USERNAME, credential: import.meta.env.VITE_TURN_CREDENTIAL }]
  : [];

const ICE_SERVERS = {
  iceServers: [
    { urls: "stun:stun.l.google.com:19302" },
    { urls: "stun:stun1.l.google.com:19302" },
    { urls: "stun:stun.cloudflare.com:3478" },
    ...TURN_SERVERS,
  ],
  iceCandidatePoolSize: 10,
};

const getErrorMessage = (err) => {
  switch (err?.name) {
    case "NotAllowedError":
      return "Camera or microphone permission was denied. Allow access in browser settings.";
    case "NotFoundError":
      return "No camera or microphone was found.";
    case "NotReadableError":
      return "Camera or microphone is being used by another application (Zoom, Teams, etc). Please close them and try again.";
    case "OverconstrainedError":
      return "The requested camera or microphone settings are not supported.";
    case "SecurityError":
      return "Media access is blocked by browser security settings. Use localhost or HTTPS.";
    case "AbortError":
      return "Camera or microphone initialization was interrupted. Close other apps or tabs using them, check device permissions, and try again.";
    default:
      return err?.message || "Unable to access camera or microphone.";
  }
};

const isAvailableForCall = (state) =>
  ["idle", "ended", "failed", "no-answer", "unavailable"].includes(state);

const normalizeWsUrl = (base, userId, token) => {
  if (!base || !userId || !token) return null;
  let url = base.replace(/\/+$/, "");
  if (url.endsWith("/chat")) {
    url += `/ws/${userId}`;
  } else {
    url += `/chat/ws/${userId}`;
  }
  return `${url}?token=${encodeURIComponent(token)}`;
};

const useWebRTC = ({ userId, token, wsBase }) => {
  const [callState, setCallState] = useState("idle");
  const [signalingState, setSignalingState] = useState("connecting");
  const [callType, setCallType] = useState("video");
  const [incomingCall, setIncomingCall] = useState(null);

  const [localStream, setLocalStream] = useState(null);
  const [remoteStreams, setRemoteStreams] = useState({});
  const [participants, setParticipants] = useState({});

  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);

  const [peerName, setPeerName] = useState("");
  const [mediaError, setMediaError] = useState("");

  const wsRef = useRef(null);
  const localStreamRef = useRef(null);
  const screenStreamRef = useRef(null);
  const peerConnectionsRef = useRef(new Map());
  const remoteStreamsRef = useRef({});
  const participantsRef = useRef({});
  const pendingCandidatesRef = useRef(new Map());
  const outgoingRef = useRef(new Map());
  const incomingRef = useRef(null);
  const callVersionRef = useRef(0);
  const callTimeoutRef = useRef(null);
  
  const callStateRef = useRef("idle");
  const callTypeRef = useRef("video");
  const mountedRef = useRef(false);
  const reconnectTimerRef = useRef(null);

  const setStateSafe = useCallback((setter, value) => {
    if (mountedRef.current) setter(value);
  }, []);

  const updateCallState = useCallback((value) => {
    callStateRef.current = value;
    setStateSafe(setCallState, value);
  }, [setStateSafe]);

  const updateCallType = useCallback((value) => {
    callTypeRef.current = value;
    setStateSafe(setCallType, value);
  }, [setStateSafe]);

  const updateRemoteStreams = useCallback((streams) => {
    remoteStreamsRef.current = streams;
    setStateSafe(setRemoteStreams, streams);
  }, [setStateSafe]);

  const updateParticipants = useCallback((data) => {
    participantsRef.current = data;
    setStateSafe(setParticipants, data);
  }, [setStateSafe]);

  const sendSignal = useCallback((message) => {
    const ws = wsRef.current;
    if (!ws || ws.readyState !== WebSocket.OPEN) return false;
    try {
      ws.send(JSON.stringify(message));
      return true;
    } catch (err) {
      console.error("WebRTC signal send failed:", err);
      return false;
    }
  }, []);

  const getMedia = useCallback(async (type, version) => {
    return acquireCallMedia(navigator.mediaDevices, type, () => version === callVersionRef.current);
  }, []);

  const stopStream = useCallback((stream) => {
    if (!stream) return;
    stream.getTracks().forEach((track) => {
      try { track.stop(); } catch {}
    });
  }, []);

  const cleanupLocalMedia = useCallback(() => {
    stopStream(screenStreamRef.current);
    screenStreamRef.current = null;
    stopStream(localStreamRef.current);
    localStreamRef.current = null;
    setStateSafe(setLocalStream, null);
    setStateSafe(setScreenSharing, false);
    setStateSafe(setMuted, false);
    setStateSafe(setCameraOff, false);
  }, [stopStream, setStateSafe]);

  const closePeer = useCallback((peerId) => {
    const pc = peerConnectionsRef.current.get(peerId);
    if (pc) {
      try {
        pc.ontrack = null;
        pc.onicecandidate = null;
        pc.onconnectionstatechange = null;
        pc.close();
      } catch {}
    }
    peerConnectionsRef.current.delete(peerId);
    pendingCandidatesRef.current.delete(peerId);
    outgoingRef.current.delete(peerId);

    const streams = { ...remoteStreamsRef.current };
    delete streams[peerId];
    updateRemoteStreams(streams);

    const people = { ...participantsRef.current };
    delete people[peerId];
    updateParticipants(people);
  }, [updateRemoteStreams, updateParticipants]);

  const cleanupPeers = useCallback(() => {
    for (const pc of peerConnectionsRef.current.values()) {
      pc.onconnectionstatechange = null;
      pc.onicecandidate = null;
      pc.ontrack = null;
      try { pc.close(); } catch {}
    }
    peerConnectionsRef.current.clear();
    pendingCandidatesRef.current.clear();
    outgoingRef.current.clear();
    updateRemoteStreams({});
    updateParticipants({});
  }, [updateRemoteStreams, updateParticipants]);

  const cleanupCall = useCallback(() => {
    callVersionRef.current += 1;
    clearTimeout(callTimeoutRef.current);
    callTimeoutRef.current = null;
    cleanupPeers();
    cleanupLocalMedia();
    incomingRef.current = null;
    setStateSafe(setIncomingCall, null);
    setStateSafe(setPeerName, "");
  }, [cleanupPeers, cleanupLocalMedia, setStateSafe]);

  const armCallTimeout = useCallback(() => {
    clearTimeout(callTimeoutRef.current);
    callTimeoutRef.current = setTimeout(() => {
      const state = callStateRef.current;
      if (state !== "calling" && state !== "connecting") return;
      peerConnectionsRef.current.forEach((_, peerId) => sendSignal({ type: "end", to: peerId }));
      cleanupCall();
      setStateSafe(setMediaError, state === "calling" ? "The call was not answered." : "The call could not connect. Check your network and try again.");
      updateCallState(state === "calling" ? "no-answer" : "failed");
    }, 40000);
  }, [cleanupCall, sendSignal, setStateSafe, updateCallState]);

  const createPeer = useCallback((peerId, name = "User") => {
    const existing = peerConnectionsRef.current.get(peerId);
    if (existing) return existing;

    const pc = new RTCPeerConnection(ICE_SERVERS);
    peerConnectionsRef.current.set(peerId, pc);

    updateParticipants({ ...participantsRef.current, [peerId]: { id: peerId, name } });

    const stream = localStreamRef.current;
    if (stream) {
      stream.getTracks().forEach((track) => {
        try { pc.addTrack(track, stream); } catch (err) {}
      });
    }

    pc.ontrack = (event) => {
      const incomingStream = event.streams?.[0];
      if (!incomingStream) return;
      updateRemoteStreams({ ...remoteStreamsRef.current, [peerId]: incomingStream });
    };

    pc.onicecandidate = (event) => {
      if (!event.candidate) return;
      sendSignal({ type: "ice", to: peerId, candidate: event.candidate });
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "connected") {
        clearTimeout(callTimeoutRef.current);
        callTimeoutRef.current = null;
        if (["calling", "connecting"].includes(callStateRef.current)) {
          updateCallState("connected");
        }
      }
      if (["failed", "closed"].includes(pc.connectionState)) {
        closePeer(peerId);
        if (peerConnectionsRef.current.size === 0 && ["calling", "connecting", "connected"].includes(callStateRef.current)) {
          cleanupCall();
          setStateSafe(setMediaError, "The call connection failed. Check your network and try again.");
          updateCallState("failed");
        }
      }
    };

    return pc;
  }, [updateParticipants, updateRemoteStreams, sendSignal, updateCallState, closePeer, cleanupCall, setStateSafe]);

  const addCandidate = useCallback(async (peerId, candidateData) => {
    if (!candidateData) return;
    const pc = peerConnectionsRef.current.get(peerId);

    try {
      const candidate = new RTCIceCandidate(candidateData);
      if (pc?.remoteDescription) {
        await pc.addIceCandidate(candidate);
      } else {
        if (!pendingCandidatesRef.current.has(peerId) && pendingCandidatesRef.current.size >= 32) {
          console.warn("Too many pending call candidates.");
          return;
        }
        const pending = pendingCandidatesRef.current.get(peerId) || [];
        if (pending.length >= 100) {
          console.warn("Too many call candidates for peer:", peerId);
          return;
        }
        pending.push(candidate);
        pendingCandidatesRef.current.set(peerId, pending);
      }
    } catch (err) {
      console.error("ICE candidate error:", err);
    }
  }, []);

  const flushCandidates = useCallback(async (peerId) => {
    const pc = peerConnectionsRef.current.get(peerId);
    if (!pc || !pc.remoteDescription) return;

    const pending = pendingCandidatesRef.current.get(peerId) || [];
    pendingCandidatesRef.current.delete(peerId);
    for (const candidate of pending) {
      try { await pc.addIceCandidate(candidate); } catch (err) {}
    }
  }, []);

  const endCall = useCallback(() => {
    const peerIds = new Set(peerConnectionsRef.current.keys());
    if (incomingRef.current) peerIds.add(incomingRef.current.from);
    peerIds.forEach((peerId) => {
      sendSignal({ type: "end", to: peerId });
    });
    cleanupCall();
    setStateSafe(setMediaError, "");
    updateCallState("idle");
  }, [sendSignal, cleanupCall, updateCallState, setStateSafe]);

  // ✅ FIXED SIGNAL HANDLER (Handles SDP payload properly)
  const handleSignal = useCallback(async (data) => {
    const type = data?.type;
    const from = data?.from;
    if (!type || !from) return;

    const peerId = Number(from);
    if (!peerId || peerId === Number(userId)) return;

    const peerNameFromSignal = data.fromName || `User ${peerId}`;

    if (type === "offer") {
      if (!isAvailableForCall(callStateRef.current)) {
        sendSignal({ type: "reject", to: peerId, reason: "busy" });
        return;
      }
      // Server sends SDP inside "sdp" property.
      incomingRef.current = { 
        from: peerId, 
        fromName: peerNameFromSignal, 
        callType: data.callType || "video", 
        sdp: data.sdp,
        groupId: data.groupId || null,
      };
      setStateSafe(setMediaError, "");
      setStateSafe(setIncomingCall, incomingRef.current);
      setStateSafe(setPeerName, peerNameFromSignal);
      updateCallType(data.callType || "video");
      updateCallState("ringing");
      return;
    }

    if (type === "answer") {
      const pc = peerConnectionsRef.current.get(peerId);
      if (!pc) return;
      try {
        // Server sends SDP inside "sdp" property.
        await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
        await flushCandidates(peerId);
        if (peerConnectionsRef.current.get(peerId) !== pc) return;
        if (pc.connectionState === "connected") {
          updateCallState("connected");
        } else {
          updateCallState("connecting");
          armCallTimeout();
        }
      } catch (err) {
        console.error("Answer handling failed:", err);
        sendSignal({ type: "end", to: peerId });
        cleanupCall();
        setStateSafe(setMediaError, "Failed to connect: " + err.message);
        updateCallState("failed");
      }
      return;
    }

    if (type === "ice" || type === "candidate") {
      await addCandidate(peerId, data.candidate);
      return;
    }

    if (type === "reject") {
      if (!peerConnectionsRef.current.has(peerId)) return;
      closePeer(peerId);
      if (peerConnectionsRef.current.size === 0) {
        cleanupCall();
        updateCallState("ended");
        const message = data.reason === "busy"
          ? "The other user is on another call."
          : data.reason === "accept-failed"
            ? "The other user could not access their camera or microphone, or connect to the call."
            : "Call was declined.";
        setStateSafe(setMediaError, message);
      }
      return;
    }

    if (type === "unavailable") {
      closePeer(peerId);
      if (peerConnectionsRef.current.size === 0) {
        cleanupCall();
        updateCallState("unavailable");
        setStateSafe(setMediaError, "The other user is unavailable.");
      }
      return;
    }

    if (type === "end") {
      const isIncoming = incomingRef.current?.from === peerId;
      if (!isIncoming && !peerConnectionsRef.current.has(peerId)) return;
      closePeer(peerId);
      if (peerConnectionsRef.current.size === 0) {
        cleanupCall();
        updateCallState("ended");
      }
      return;
    }
  }, [userId, sendSignal, updateCallType, updateCallState, addCandidate, flushCandidates, closePeer, cleanupCall, armCallTimeout, setStateSafe]);

  // ✅ FIXED ACCEPT CALL (Sends SDP properly)
  const acceptCall = useCallback(async (audioOnly = false) => {
    const incoming = incomingRef.current;
    if (!incoming || callStateRef.current !== "ringing") return;
    const version = callVersionRef.current;
    setStateSafe(setMediaError, "");
    updateCallState("connecting");

    let stream;
    try {
      stream = await getMedia(audioOnly ? "audio" : incoming.callType, version);
    } catch (err) {
      if (version !== callVersionRef.current) return;
      console.error("Call media access failed:", err);
      setStateSafe(setMediaError, getErrorMessage(err));
      updateCallState("ringing");
      return;
    }

    try {
      if (version !== callVersionRef.current) {
        stopStream(stream);
        return;
      }
      localStreamRef.current = stream;
      setStateSafe(setLocalStream, stream);
      setStateSafe(setCameraOff, audioOnly && incoming.callType === "video");

      const pc = createPeer(incoming.from, incoming.fromName);
      
      // The incoming.sdp holds the raw SDP string from the server
      await pc.setRemoteDescription(new RTCSessionDescription(incoming.sdp));
      await flushCandidates(incoming.from);
      if (version !== callVersionRef.current) return;

      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      if (version !== callVersionRef.current) return;

      const sent = sendSignal({ 
        type: "answer", 
        to: incoming.from, 
        sdp: pc.localDescription 
      });

      if (!sent) throw new Error("Unable to send call answer.");

      setStateSafe(setIncomingCall, null);
      incomingRef.current = null;
      if (pc.connectionState === "connected") updateCallState("connected");
      else armCallTimeout();
    } catch (err) {
      if (version !== callVersionRef.current) return;
      console.error("Accept call error:", err);
      setStateSafe(setMediaError, getErrorMessage(err));
      sendSignal({ type: "reject", to: incoming.from, reason: "accept-failed" });
      cleanupCall();
      updateCallState("failed");
    }
  }, [getMedia, stopStream, createPeer, flushCandidates, sendSignal, cleanupCall, updateCallState, armCallTimeout, setStateSafe]);

  const rejectCall = useCallback(() => {
    const incoming = incomingRef.current;
    if (incoming) sendSignal({ type: "reject", to: incoming.from });
    cleanupCall();
    updateCallState("idle");
  }, [sendSignal, cleanupCall, updateCallState]);

  const startCall = useCallback(async (targetId, targetName, options = {}) => {
    if (!isAvailableForCall(callStateRef.current)) return;
    const type = options.callType || "video";
    setStateSafe(setMediaError, "");
    updateCallType(type);
    setStateSafe(setPeerName, targetName || "User");
    updateCallState("calling");
    const version = callVersionRef.current;

    try {
      const stream = await getMedia(type, version);
      if (version !== callVersionRef.current) {
        stopStream(stream);
        return;
      }
      localStreamRef.current = stream;
      setStateSafe(setLocalStream, stream);

      const peerId = Number(targetId);
      outgoingRef.current.set(peerId, { name: targetName, callType: type });

      const pc = createPeer(peerId, targetName);
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      if (version !== callVersionRef.current) return;

      const sent = sendSignal({
        type: "offer",
        to: peerId,
        sdp: pc.localDescription,
        callType: type,
        fromName: localStorage.getItem("userName") || "Someone",
      });

      if (!sent) throw new Error("Unable to send call request.");
      armCallTimeout();
    } catch (err) {
      if (version !== callVersionRef.current) return;
      console.error("Start call error:", err);
      setStateSafe(setMediaError, getErrorMessage(err));
      cleanupCall();
      updateCallState("failed");
    }
  }, [getMedia, stopStream, createPeer, sendSignal, cleanupCall, updateCallType, updateCallState, armCallTimeout, setStateSafe]);

  const startGroupCall = useCallback(async (group, type = "video") => {
    if (!group) return;
    if (!isAvailableForCall(callStateRef.current)) return;
    updateCallType(type);
    updateCallState("calling");
    setStateSafe(setPeerName, group.name || "Group");
    setStateSafe(setMediaError, "");
    const version = callVersionRef.current;

    try {
      const stream = await getMedia(type, version);
      if (version !== callVersionRef.current) {
        stopStream(stream);
        return;
      }
      localStreamRef.current = stream;
      setStateSafe(setLocalStream, stream);

      const members = group.members || [];
      const memberIds = members.map((m) => Number(m.user_id ?? m.id)).filter((id) => id && id !== Number(userId));
      if (memberIds.length === 0) throw new Error("This group has no other members.");

      for (const peerId of memberIds) {
        const member = members.find((m) => Number(m.user_id ?? m.id) === peerId);
        const name = member?.name || `User ${peerId}`;
        outgoingRef.current.set(peerId, { name, callType: type });

        const pc = createPeer(peerId, name);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        if (version !== callVersionRef.current) return;
        
        const sent = sendSignal({
          type: "offer",
          to: peerId,
          sdp: pc.localDescription,
          callType: type,
          groupId: group.id,
          fromName: localStorage.getItem("userName") || "Someone",
        });
        if (!sent) throw new Error("Unable to send call request.");
      }
      if (callStateRef.current === "calling") armCallTimeout();
    } catch (err) {
      if (version !== callVersionRef.current) return;
      console.error("Group call error:", err);
      peerConnectionsRef.current.forEach((_, peerId) => sendSignal({ type: "end", to: peerId }));
      setStateSafe(setMediaError, getErrorMessage(err));
      cleanupCall();
      updateCallState("failed");
    }
  }, [userId, getMedia, stopStream, createPeer, sendSignal, cleanupCall, updateCallType, updateCallState, armCallTimeout, setStateSafe]);

  const toggleMute = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const tracks = stream.getAudioTracks();
    if (!tracks.length) return setStateSafe(setMediaError, "No microphone track available.");
    const nextMuted = !muted;
    tracks.forEach((track) => { track.enabled = !nextMuted; });
    setStateSafe(setMuted, nextMuted);
  }, [muted, setStateSafe]);

  const toggleCamera = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const tracks = stream.getVideoTracks();
    if (!tracks.length) return setStateSafe(setMediaError, "No camera track available.");
    const nextOff = !cameraOff;
    tracks.forEach((track) => { track.enabled = !nextOff; });
    setStateSafe(setCameraOff, nextOff);
  }, [cameraOff, setStateSafe]);

  const startScreenShare = useCallback(async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) return;
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      screenStreamRef.current = displayStream;
      const screenTrack = displayStream.getVideoTracks()[0];
      if (!screenTrack) return stopStream(displayStream);

      for (const pc of peerConnectionsRef.current.values()) {
        const sender = pc.getSenders().find((s) => s.track?.kind === "video");
        if (sender) await sender.replaceTrack(screenTrack);
        else pc.addTrack(screenTrack, displayStream);
      }
      screenTrack.onended = () => stopScreenShare();
      setStateSafe(setScreenSharing, true);
    } catch (err) {
      setStateSafe(setMediaError, "Screen sharing was cancelled.");
    }
  }, [stopStream, setStateSafe]);

  const stopScreenShare = useCallback(async () => {
    const screenStream = screenStreamRef.current;
    if (!screenStream) return;
    const cameraTrack = localStreamRef.current?.getVideoTracks()?.[0] || null;
    for (const pc of peerConnectionsRef.current.values()) {
      const sender = pc.getSenders().find((s) => s.track?.kind === "video");
      if (sender && cameraTrack) await sender.replaceTrack(cameraTrack);
    }
    stopStream(screenStream);
    screenStreamRef.current = null;
    setStateSafe(setScreenSharing, false);
  }, [stopStream, setStateSafe]);

  useEffect(() => {
    mountedRef.current = true;
    if (!userId || !token || !wsBase) {
      setSignalingState("closed");
      return () => { mountedRef.current = false; };
    }

    const url = normalizeWsUrl(wsBase, userId, token);
    if (!url) {
      setSignalingState("closed");
      return () => { mountedRef.current = false; };
    }

    let socket;
    let disposed = false;
    let reconnectAttempts = 0;

    const connect = () => {
      if (disposed) return;
      setSignalingState("connecting");
      try {
        socket = new WebSocket(url);
        wsRef.current = socket;
      } catch (err) {
        console.error("WebSocket creation error:", err);
        setSignalingState("closed");
        return;
      }

      socket.onopen = () => {
        if (!disposed) {
          reconnectAttempts = 0;
          setSignalingState("open");
        }
      };

      socket.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);
          await handleSignal(data);
        } catch (err) {
          console.error("Signal processing error:", err);
        }
      };

      socket.onerror = (event) => {
        console.error("WebRTC WebSocket error:", event);
      };

      socket.onclose = (event) => {
        if (disposed) return;
        if (wsRef.current === socket) wsRef.current = null;
        if (event.code === 1008) {
          setSignalingState("closed");
          return;
        }
        setSignalingState("connecting");
        const delay = Math.min(1000 * (2 ** reconnectAttempts), 30000);
        reconnectAttempts = Math.min(reconnectAttempts + 1, 5);
        reconnectTimerRef.current = setTimeout(connect, delay);
      };
    };

    const connectTimeout = setTimeout(connect, 150);

    return () => {
      disposed = true;
      mountedRef.current = false;
      clearTimeout(connectTimeout);
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
      try {
        if (socket) socket.close();
      } catch {}
      if (wsRef.current === socket) wsRef.current = null;
      cleanupCall();
    };
  }, [userId, token, wsBase, handleSignal, cleanupCall]);

  return {
    callState, signalingState, callType, incomingCall, localStream, remoteStreams, participants, muted, cameraOff, screenSharing, peerName, mediaError, startCall, startGroupCall, acceptCall, rejectCall, endCall, toggleMute, toggleCamera, startScreenShare, stopScreenShare,
  };
};

export default useWebRTC;