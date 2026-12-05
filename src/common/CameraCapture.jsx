// src/components/common/CameraCapture.jsx
/* eslint-disable react/prop-types */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiCamera, FiX, FiRefreshCw, FiCheck } from "react-icons/fi";

/**
 * Opens the user's webcam, lets them capture a photo, returns a JPEG data URL.
 *
 * Props:
 *   open        — boolean; when false renders nothing
 *   onClose     — () => void
 *   onCapture   — (dataUrl) => void
 *   title       — string
 *   actionLabel — string  ("Punch In" / "Punch Out")
 */
export default function CameraCapture({
  open,
  onClose,
  onCapture,
  title = "Capture Photo",
  actionLabel = "Confirm",
}) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [error, setError] = useState("");
  const [preview, setPreview] = useState(null);
  const [booting, setBooting] = useState(false);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startStream = useCallback(async () => {
    setError("");
    setBooting(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err) {
      const msg =
        err?.name === "NotAllowedError"
          ? "Camera permission denied. Please allow camera access and try again."
          : err?.name === "NotFoundError"
          ? "No camera found on this device."
          : "Unable to access camera.";
      setError(msg);
    } finally {
      setBooting(false);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      stopStream();
      setPreview(null);
      setError("");
      return;
    }
    startStream();
    return () => stopStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const w = video.videoWidth || 640;
    const h = video.videoHeight || 480;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext("2d");
    // Mirror horizontally so the saved photo matches the live preview
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, w, h);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
    setPreview(dataUrl);
    stopStream();
  };

  const retake = async () => {
    setPreview(null);
    await startStream();
  };

  const confirm = () => {
    if (!preview) return;
    onCapture?.(preview);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
      style={{ background: "rgba(15,23,42,0.65)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <h3 className="text-sm font-bold text-slate-900 inline-flex items-center gap-2">
            <FiCamera size={15} /> {title}
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
            aria-label="Close"
          >
            <FiX size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5">
          <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-[4/3]">
            {!preview && (
              <video
                ref={videoRef}
                playsInline
                muted
                autoPlay
                className="w-full h-full object-cover"
                style={{ transform: "scaleX(-1)" }}
              />
            )}
            {preview && (
              <img src={preview} alt="Captured" className="w-full h-full object-cover" />
            )}

            {booting && !preview && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60">
                <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              </div>
            )}

            {error && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-slate-900/80">
                <FiCamera size={26} className="text-white/60 mb-2" />
                <p className="text-white text-xs">{error}</p>
                <button
                  onClick={startStream}
                  className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-slate-900 text-xs font-bold"
                >
                  <FiRefreshCw size={12} /> Retry
                </button>
              </div>
            )}
          </div>

          <canvas ref={canvasRef} className="hidden" />

          <p className="mt-3 text-[11px] text-slate-500 text-center">
            Your photo is stored with the attendance record for verification.
          </p>

          {/* Actions */}
          <div className="mt-4 flex gap-2">
            {!preview ? (
              <>
                <button
                  onClick={onClose}
                  className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={capture}
                  disabled={booting || !!error}
                  className="flex-1 h-11 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
                >
                  <FiCamera size={14} /> Capture
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={retake}
                  className="flex-1 h-11 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <FiRefreshCw size={13} /> Retake
                </button>
                <button
                  onClick={confirm}
                  className="flex-1 h-11 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <FiCheck size={14} /> {actionLabel}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}