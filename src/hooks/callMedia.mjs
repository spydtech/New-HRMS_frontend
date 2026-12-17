export async function acquireCallMedia(mediaDevices, type, isCurrent = () => true) {
  if (!mediaDevices?.getUserMedia) {
    throw new Error("Camera and microphone access requires a supported browser on localhost or HTTPS.");
  }

  const constraints = { audio: true, video: type !== "audio" };
  const delays = [350, 900];
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await mediaDevices.getUserMedia(constraints);
    } catch (error) {
      if (!isCurrent() || !["AbortError", "NotReadableError"].includes(error?.name) || attempt >= delays.length) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
      if (!isCurrent()) throw error;
    }
  }
}
