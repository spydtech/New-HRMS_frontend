import { useEffect, useState } from "react";
import { FaAndroid } from "react-icons/fa";
import { Capacitor } from "@capacitor/core";
import PropTypes from "prop-types";

const APK_URL = "/downloads/rubichr.apk";

export default function AndroidDownload({ compact = false }) {
  const [available, setAvailable] = useState(null);
  useEffect(() => {
    if (Capacitor.isNativePlatform()) return undefined;
    let active = true;
    fetch(APK_URL, { method: "HEAD" }).then((response) => {
      if (active) setAvailable(response.ok);
    }).catch(() => { if (active) setAvailable(false); });
    return () => { active = false; };
  }, []);
  if (Capacitor.isNativePlatform()) return null;
  if (available !== true) return null;
  return (
    <a href={APK_URL} download="RubicHR.apk" title="Download Android app" aria-label="Download Android app" className={compact ? "flex h-9 w-9 items-center justify-center rounded-xl text-emerald-700 hover:bg-emerald-50" : "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-50"}>
      <FaAndroid size={17} />{!compact && <span>Download Android app</span>}
    </a>
  );
}

AndroidDownload.propTypes = { compact: PropTypes.bool };
