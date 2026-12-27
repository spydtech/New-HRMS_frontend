import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const root = process.cwd();
const android = resolve(root, "android");
const command = process.platform === "win32" ? "cmd.exe" : "./gradlew";
const args = process.platform === "win32" ? ["/d", "/s", "/c", "gradlew.bat :app:assembleDebug"] : [":app:assembleDebug"];
const build = spawnSync(command, args, { cwd: android, stdio: "inherit", shell: false });
if (build.status !== 0) process.exit(build.status || 1);
const apk = resolve(android, "app/build/outputs/apk/debug/app-debug.apk");
if (!existsSync(apk)) throw new Error("Android build did not produce app-debug.apk");
const downloads = resolve(root, "public/downloads");
mkdirSync(downloads, { recursive: true });
copyFileSync(apk, resolve(downloads, "rubichr.apk"));
const webDownloads = resolve(root, "dist/downloads");
if (existsSync(resolve(root, "dist"))) {
  mkdirSync(webDownloads, { recursive: true });
  copyFileSync(apk, resolve(webDownloads, "rubichr.apk"));
}
console.log("APK ready: public/downloads/rubichr.apk");
