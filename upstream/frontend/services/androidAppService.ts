import { Platform } from 'react-native';
import * as IntentLauncher from 'expo-intent-launcher';

/**
 * Android-only app launcher.
 *
 * The user supplies a package identifier. Android resolves the app's launcher
 * activity through ACTION_MAIN + CATEGORY_LAUNCHER. This does not enumerate
 * installed packages and does not attempt to run Windows executables.
 */
export async function launchAndroidApp(packageName: string): Promise<{ ok: boolean; reason?: string }> {
  const normalized = packageName.trim();
  if (!normalized || !/^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)+$/.test(normalized)) {
    return { ok: false, reason: 'invalid-package-name' };
  }
  if (Platform.OS !== 'android') {
    return { ok: false, reason: 'android-only' };
  }

  try {
    await IntentLauncher.startActivityAsync('android.intent.action.MAIN', {
      packageName: normalized,
      category: 'android.intent.category.LAUNCHER',
    });
    return { ok: true };
  } catch {
    return { ok: false, reason: 'app-not-found-or-launch-blocked' };
  }
}

/**
 * Opens Android's app-details screen for a known package.
 * Useful as a safe fallback when the package has no launchable activity.
 */
export async function openAndroidAppSettings(packageName: string): Promise<boolean> {
  if (Platform.OS !== 'android' || !packageName.trim()) return false;
  try {
    await IntentLauncher.startActivityAsync('android.settings.APPLICATION_DETAILS_SETTINGS', {
      data: `package:${packageName.trim()}`,
    });
    return true;
  } catch {
    return false;
  }
}
