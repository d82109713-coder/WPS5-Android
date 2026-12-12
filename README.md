# WPS5 Mobile (Android port)

Android adaptation of [WPS5 by angelvc25](https://github.com/angelvc25/WPS5).

The original project is licensed under **GNU Affero General Public License v3.0 (AGPL-3.0)**. This adaptation preserves upstream source under `upstream/frontend/`; retain upstream copyright and license notices. This is an independent community adaptation and is not affiliated with or endorsed by Sony or PlayStation.

## Android integration

- Expo SDK 54 / React Native 0.81.5.
- Expo Router uses the preserved upstream routes in `upstream/frontend/app`.
- Android package: `com.david.wps5mobile`.
- Android library records are stored locally with AsyncStorage.
- Android app launching uses an explicit package ID and Android's launcher intent.
- Windows/Electron dependencies are intentionally excluded from the Android dependency set.

## Current status

**Work in progress — not APK-ready.** The upstream UI and services are being integrated incrementally. The Android port still needs replacement of many Electron IPC features, broader Android-native app discovery, dependency/type checks, and a successful device build/install test. Original binary assets are configured to download automatically during dependency installation, but that path has not yet passed CI. Windows `.exe` games cannot run natively on Android.

See [PORTING_MATRIX.md](./PORTING_MATRIX.md) for readiness criteria and remaining work.

## Build

After the port passes its integration and device checks, use the EAS preview profile to produce an installable APK:

```sh
eas build --platform android --profile preview
```

Do not treat a queued EAS build as a completed or tested APK.
