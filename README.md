# New-HRMS_frontend

## Android app

The Android app wraps the existing React application with Capacitor. It needs a
reachable HTTPS HRMS backend; the web development fallback (`localhost:8000`)
points to the phone itself and cannot be used for an Android build.

Prerequisites: Node.js, Android Studio with Android SDK Platform 35, and JDK 21
or newer compatible with Gradle 8.11. Configure the Android SDK in Android
Studio or set `ANDROID_HOME` to its location.

From the frontend directory in PowerShell:

```powershell
npm install --legacy-peer-deps
npm run android:sync
npm run android:open
```

Production builds use `https://api.hrms.spydtech.com/api/v1` by default.
Set `VITE_API_URL` before building to override it, for example when using a
staging backend. The URL is included in the app bundle, so do not put
credentials or secrets in it. The sync command
validates the URL, builds the web app, and copies it into the Android project.
Repeat it after frontend or configuration changes. Vite production `.env` files
may also supply `VITE_API_URL`.
Development builds without an override continue to use the local API at
`http://localhost:8000/api/v1`.

Configure the deployed backend's `CORS_ORIGINS` to include both
`https://www.rubichr.com` and `https://localhost` (the default Capacitor Android
WebView origin), **in addition to** any other required origins. Set the
backend environment value to a JSON array, for example
`["https://www.rubichr.com","https://localhost"]`, and restart the backend.
HTTPS must use a certificate trusted by the device.

Build a debug APK in Android Studio, or from PowerShell:

```powershell
Set-Location android
.\gradlew.bat assembleDebug
```

The debug APK is written to `android\app\build\outputs\apk\debug\app-debug.apk`.
The generated application ID `com.spydtech.hrms` is provisional; confirm it
before publishing, as changing it later creates a different Android app.
Release distribution requires a separately configured signing key; never
commit keystores or credentials.

Camera, microphone, and foreground location permissions are requested when
their existing features are used. Test login, navigation, attendance, chat,
location, downloads, and payments on actual devices against the configured
backend before release; browser features and external payment flows can behave
differently in an Android WebView. Push notifications are not configured.

The in-app notification bell opens the appropriate enabled workspace module.
Direct and group chat notifications open their conversation; project
notifications open the project details for HR/admin users and the project list
for employees. View all notifications provides a paginated history. Unsupported
links and modules unavailable to the user's account are reported in the app.

### USB-only local debugging

For development on a USB-connected Android device, the local backend may run
on `127.0.0.1:8000`. Keep the phone connected with USB debugging authorized.
In one PowerShell window, from the frontend directory, run:

```powershell
node scripts\android-usb-proxy.mjs
```

In another window, connect the device and build the debug app:

```powershell
adb reverse tcp:18000 tcp:18000
$env:VITE_API_URL = "http://localhost:18000/api/v1"
npm run build
npx cap sync android
Set-Location android
.\gradlew.bat :app:assembleDebug
adb install -r app\build\outputs\apk\debug\app-debug.apk
```

Keep the backend and proxy running and repeat `adb reverse` after reconnecting.
This HTTP connection is restricted to the device's localhost and forwarded over
USB; it is not a Wi-Fi or production setup. The debug-only Android network
policy permits cleartext only to localhost. Before a release build, run
`npm run android:sync` with the real HTTPS API URL to replace the debug bundle.
