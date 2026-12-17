import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

export function RemoteMedia({ stream, name, audioOnly = false }) {
  const mediaRef = useRef(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const element = mediaRef.current;
    if (!element) return undefined;
    let active = true;
    element.srcObject = stream;
    element.play().then(() => {
      if (active) setBlocked(false);
    }).catch((error) => {
      if (active) {
        console.warn("Call playback needs user interaction:", error);
        setBlocked(true);
      }
    });
    return () => {
      active = false;
      element.srcObject = null;
    };
  }, [stream]);

  const enablePlayback = async () => {
    try {
      await mediaRef.current.play();
      setBlocked(false);
    } catch (error) {
      console.error("Unable to play call audio:", error);
      setBlocked(true);
    }
  };

  const playbackButton = blocked && (
    <button type="button" onClick={enablePlayback} className="relative z-10 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-slate-900">
      Enable sound for {name}
    </button>
  );

  if (audioOnly) {
    return (
      <div>
        <audio ref={mediaRef} autoPlay playsInline />
        {playbackButton}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl bg-black aspect-video">
      <video ref={mediaRef} autoPlay playsInline className="h-full w-full object-cover" />
      <span className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-0.5 text-[11px] text-white/90">{name}</span>
      {playbackButton}
    </div>
  );
}

RemoteMedia.propTypes = {
  stream: PropTypes.object.isRequired,
  name: PropTypes.string.isRequired,
  audioOnly: PropTypes.bool,
};

export function IncomingCallSound() {
  const contextRef = useRef(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      setBlocked(true);
      return undefined;
    }
    let context;
    try {
      context = new AudioContext();
    } catch (error) {
      console.error("Unable to start incoming call sound:", error);
      setBlocked(true);
      return undefined;
    }
    contextRef.current = context;
    const updateState = () => setBlocked(context.state !== "running");
    context.addEventListener("statechange", updateState);
    updateState();

    const ring = () => {
      if (context.state !== "running") return;
      [0, 0.3].forEach((offset) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.frequency.value = 660;
        gain.gain.setValueAtTime(0.08, context.currentTime + offset);
        gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + offset + 0.2);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(context.currentTime + offset);
        oscillator.stop(context.currentTime + offset + 0.2);
      });
    };
    ring();
    const timer = window.setInterval(ring, 2000);
    return () => {
      window.clearInterval(timer);
      context.removeEventListener("statechange", updateState);
      contextRef.current = null;
      context.close().catch((error) => console.warn("Unable to close call sound:", error));
    };
  }, []);

  const enableSound = async () => {
    try {
      if (!contextRef.current) throw new Error("Audio is not supported by this browser.");
      await contextRef.current.resume();
      setBlocked(contextRef.current.state !== "running");
    } catch (error) {
      console.error("Unable to enable incoming call sound:", error);
      setBlocked(true);
    }
  };

  return blocked ? (
    <div className="mb-4 text-sm text-amber-700" role="status">
      Incoming call sound is unavailable until your browser allows audio.
      <button type="button" onClick={enableSound} className="ml-1 font-bold underline">Enable sound</button>
    </div>
  ) : null;
}
