# WPS5 Android — porting and integration status

This branch preserves the upstream WPS5 source under `upstream/frontend/` while the Android application is assembled at the repository root.

## Integration base
- Expo SDK 54 / React Native 0.81.5 / React 19.1.0.
- Expo Router is configured to use `upstream/frontend/app` as its route root for EAS preview and production builds.
- A post-install asset synchronizer restores the original upstream binary assets from the public source repository before bundling.
- Original app icon, adaptive icon, and splash assets are configured.
- An Android-specific library persistence service stores package-based app entries in AsyncStorage; the Add App screen can accept an Android package ID.
- The launcher has an Android intent path for opening an app by package ID.
- The Add App screen can hand a user-selected APK file to Android's package installer; Android's per-source permission still requires user approval.
- A CI workflow now checks Expo configuration and TypeScript after dependency installation.
- The root dependency set intentionally excludes Windows/Electron-only packages such as `node-hid`, `win-media-control`, and `windows-media-sessions`.
- Android package ID: `com.david.wps5mobile`.

## Not yet APK-ready
- The upstream screen tree still calls `window.electronAPI` in many places. Those calls need Android implementations or guarded Android fallbacks.
- `scripts/sync-upstream-assets.js` now restores the original 337-file asset tree during `npm install` / EAS dependency installation. The upstream asset set is approximately 226 MB, so the cloud build must complete this download before Metro bundling.
- Core app fonts, launcher imagery, and several key navigation images have also been copied into the repository's upstream asset tree. The initial Android library load/save/launch path is not a replacement for every Electron feature.
- Windows/Steam/EXE installation and launch flows cannot be carried over literally to Android. Android app discovery, package launch, document access, and APK installation need Android-native equivalents and appropriate platform permissions.
- Binary assets are restored by a build-time synchronizer, but that synchronizer has not yet completed a CI run; asset availability and download size still need validation.
- The original app's complete dependency graph has not yet passed the new CI type-check or an Android build.
- Gamepad handling and media controls still need device testing on Android.
- No APK has been built or verified from this branch.

## Porting rules
1. Keep upstream credits and the AGPL-3.0 license notices.
2. Preserve original UI and behavior where Android supports them.
3. Replace Windows-only behavior with Android APIs; never pretend Windows executables run on Android.
4. Keep features marked incomplete until implemented and tested on a real Android device.
5. Generate an APK only after integration, dependency checks, asset checks, and an Android build/install smoke test pass.
