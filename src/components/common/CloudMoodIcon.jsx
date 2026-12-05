/* eslint-disable react/prop-types */
import {
  FaCloud,
  FaCloudMoon,
  FaCloudRain,
  FaCloudShowersHeavy,
  FaCloudSun,
  FaRainbow,
  FaSnowflake,
} from "react-icons/fa";
import { useTheme } from "../../context/ThemeContext";

const MOOD_ICONS = {
  cloud: FaCloud,
  "cloud-sun": FaCloudSun,
  "cloud-moon": FaCloudMoon,
  "cloud-rain": FaCloudRain,
  drizzle: FaCloudShowersHeavy,
  aurora: FaRainbow,
  snow: FaSnowflake,
};

function CloudMoodIcon({ mood, size = 17, className, style }) {
  const { theme, themes } = useTheme();
  const iconMood = mood || themes[theme]?.icon || "cloud-sun";
  const Icon = MOOD_ICONS[iconMood] || FaCloud;

  return <Icon size={size} className={className} style={style} aria-hidden="true" />;
}

export default CloudMoodIcon;
