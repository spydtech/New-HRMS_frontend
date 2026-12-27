# New-HRMS_frontend

## Android app

The Android app wraps the existing React application with Capacitor. It needs a
reachable HTTPS HRMS backend; the web development fallback (`localhost:8000`)
points to the phone itself and cannot be used for an Android build.
Signed-out Android users start at the login screen; signed-in users continue to
their role's workspace. The public website retains its landing page.

Prerequisites: Node.js, Android Studio with Android SDK Platform 35, and JDK 21
or newer compatible with Gradle 8.11. Configure the Android SDK in Android
Studio or set `ANDROID_HOME` to its location.

From the frontend directory in PowerShell:

```powershell
npm install --legacy-peer-deps
npm run android:sync
npm run android:open
```

Production builds use the URL in `src/services/productionApi.mjs` by default.
Set `VITE_API_URL` before building to override it, for example when using a
staging backend. The URL is included in the app bundle, so do not put
credentials or secrets in it. The sync command
validates the URL, builds the web app, and copies it into the Android project.
Repeat it after frontend or configuration changes. Vite production `.env` files
may also supply `VITE_API_URL`.
Development builds without an override continue to use the local API at
`http://localhost:8000/api/v1`.

The backend includes `https://www.rubichr.com` and `https://localhost` (the
default Capacitor Android WebView origin) in its CORS allowlist. Add other
required origins using `CORS_ORIGINS` and redeploy the backend after changes.
HTTPS must use a certificate trusted by the device.

Company administrators and HR administrators can use Support. In the workspace
assistant, choose "Support ticket status" or "Create support ticket"; the latter
accepts `Create support ticket: subject | description` and requires confirmation.
Employees can view appreciation; HR, administrators and managers can give it.
Employee of the Month awards remain restricted to HR and administrators.

Build a debug APK in Android Studio, or from PowerShell:

```powershell
Set-Location android
.\gradlew.bat assembleDebug
```

The debug APK is written to `android\app\build\outputs\apk\debug\app-debug.apk`.
Run `npm run android:build` to build it and copy it to
`public/downloads/rubichr.apk`. The navbar and sidebar show an Android download
link when that file is available; the link is hidden inside the installed app.
Run `npm run android:sync` before building a production-connected APK.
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

The payroll workspace's PF Contributions tab lists employee and employer PF
amounts from finalized or paid payslips. These figures are payroll calculations,
not an EPFO balance or confirmation that contributions were deposited.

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
