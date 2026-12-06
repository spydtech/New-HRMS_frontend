import { loadEnv } from "vite";
import process from "node:process";
import { PRODUCTION_API_URL } from "../src/services/productionApi.mjs";

const value = loadEnv("production", process.cwd(), "VITE_").VITE_API_URL || PRODUCTION_API_URL;
let apiUrl;
try {
  apiUrl = new URL(value);
} catch {
  console.error("Set VITE_API_URL to the HTTPS backend API URL ending in /api/v1 before syncing Android.");
  process.exit(1);
}
if (
  apiUrl.protocol !== "https:" ||
  !apiUrl.pathname.replace(/\/+$/, "").endsWith("/api/v1") ||
  apiUrl.username || apiUrl.password || apiUrl.search || apiUrl.hash ||
  ["localhost", "127.0.0.1", "::1", "[::1]", "10.0.2.2"].includes(apiUrl.hostname)
) {
  console.error("VITE_API_URL must be a reachable HTTPS URL ending in /api/v1, without credentials or query parameters.");
  process.exit(1);
}
