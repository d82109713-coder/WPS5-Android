# WPS5 Android — porting and integration status

This branch preserves the upstream WPS5 source under `upstream/frontend/` while the Android application is assembled at the repository root.

## Integration base
- Expo SDK 54 / React Native 0.81.5 / React 19.1.0.
- Expo Router is configured to use `upstream/frontend/app` as its route root.
- The root dependency set intentionally excludes Windows/Electron-only packages such as `node-hid`, `win-media-control`, and `windows-media-sessions`.
- Android package ID: `com.david.wps5mobile`.

## Not yet APK-ready
- The upstream screen tree still calls `window.electronAPI` in many places. Those calls need Android implementations or guarded Android fallbacks.
- Windows/Steam/EXE installation and launch flows cannot be carried over literally to Android. Android app discovery, package launch, document access, and APK installation need Android-native equivalents and appropriate platform permissions.
- Upstream fonts, images, videos, sounds, and other binary assets are not yet fully copied into the Android app tree. Several original screens use static `require()` references to those assets.
- The original app's complete dependency graph has not yet been type-checked or built on Android.
- Gamepad handling and media controls still need device testing on Android.
- No release APK has been built or verified from this branch.

## Porting rules
1. Keep upstream credits and the AGPL-3.0 license notices.
2. Preserve original UI and behavior where Android supports them.
3. Replace Windows-only behavior with Android APIs; never pretend Windows executables run on Android.
4. Keep features marked incomplete until implemented and tested on a real Android device.
5. Generate an APK only after integration, dependency checks, asset checks, and an Android build/install smoke test pass.
