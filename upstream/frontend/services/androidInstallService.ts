import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import * as IntentLauncher from 'expo-intent-launcher';

export type AndroidInstallResult =
  | { ok: true; uri: string }
  | { ok: false; reason: 'android-only' | 'cancelled' | 'not-an-apk' | 'missing-file' | 'unsupported' | 'launch-failed' };

/**
 * Starts Android's native package installer for an APK selected by the user.
 * Android still controls the confirmation screen and unknown-apps permission.
 */
export async function pickAndInstallAndroidApk(): Promise<AndroidInstallResult> {
  if (Platform.OS !== 'android') return { ok: false, reason: 'android-only' };

  try {
    const picked = await DocumentPicker.getDocumentAsync({
      type: 'application/vnd.android.package-archive',
      copyToCacheDirectory: true,
      multiple: false,
    });
    if (picked.canceled || !picked.assets?.[0]) return { ok: false, reason: 'cancelled' };

    const asset = picked.assets[0];
    if (!asset.name.toLowerCase().endsWith('.apk') && asset.mimeType !== 'application/vnd.android.package-archive') {
      return { ok: false, reason: 'not-an-apk' };
    }
    const info = await FileSystem.getInfoAsync(asset.uri);
    if (!info.exists) return { ok: false, reason: 'missing-file' };

    const contentUri = await FileSystem.getContentUriAsync(asset.uri);
    await IntentLauncher.startActivityAsync('android.intent.action.VIEW', {
      data: contentUri,
      type: 'application/vnd.android.package-archive',
      flags: 1,
    });
    return { ok: true, uri: asset.uri };
  } catch (error: any) {
    const message = String(error?.message || '');
    if (/not implemented|not available/i.test(message)) return { ok: false, reason: 'unsupported' };
    return { ok: false, reason: 'launch-failed' };
  }
}
