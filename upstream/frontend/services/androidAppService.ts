import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import * as IntentLauncher from 'expo-intent-launcher';

export type AndroidLibraryApp = {
  id: string; title: string; path: string; packageName: string;
  type: 'game' | 'media' | 'web'; platform: string;
  image?: string; backgroundImage?: string; logo?: string;
  description?: string; rating?: number; publisher?: string;
  genres?: string[]; releaseDate?: string; isFavorite?: boolean;
  lastPlayed?: number; playtimeMinutes?: number; playtime_forever?: number;
};

const STORAGE_KEY = 'wps5_android_library_v1';
const isValidPackage = (value: string) => /^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)+$/.test(value.trim());

export async function getAndroidLibraryApps(): Promise<AndroidLibraryApp[]> {
  if (Platform.OS !== 'android') return [];
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x) => x && typeof x.id === 'string') : [];
  } catch { return []; }
}

export async function saveAndroidLibraryApp(app: Omit<AndroidLibraryApp, 'id'> & { id?: string }): Promise<AndroidLibraryApp> {
  if (Platform.OS !== 'android') throw new Error('Android-only library storage');
  if (!isValidPackage(app.packageName)) throw new Error('Invalid Android package name');
  const items = await getAndroidLibraryApps();
  const id = app.id || `android_${app.packageName}`;
  const saved = { ...app, id, path: app.packageName };
  const next = [...items.filter((item) => item.id !== id), saved];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return saved;
}

export async function deleteAndroidLibraryApp(id: string): Promise<void> {
  const items = await getAndroidLibraryApps();
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items.filter((item) => item.id !== id)));
}

export async function launchAndroidApp(packageName: string): Promise<{ ok: boolean; reason?: string }> {
  const normalized = packageName.trim();
  if (!isValidPackage(normalized)) return { ok: false, reason: 'invalid-package-name' };
  if (Platform.OS !== 'android') return { ok: false, reason: 'android-only' };
  try {
    await IntentLauncher.startActivityAsync('android.intent.action.MAIN', {
      packageName: normalized, category: 'android.intent.category.LAUNCHER',
    });
    return { ok: true };
  } catch { return { ok: false, reason: 'app-not-found-or-launch-blocked' }; }
}

export async function openAndroidAppSettings(packageName: string): Promise<boolean> {
  if (Platform.OS !== 'android' || !packageName.trim()) return false;
  try {
    await IntentLauncher.startActivityAsync('android.settings.APPLICATION_DETAILS_SETTINGS', {
      data: `package:${packageName.trim()}`,
    });
    return true;
  } catch { return false; }
}

/**
 * Hands a user-selected APK URI to Android's native package installer.
 * Android may first require the user to allow installs from this app in Settings.
 */
export async function installAndroidApk(uri: string): Promise<boolean> {
  if (Platform.OS !== 'android' || !uri.trim()) return false;
  try {
    await IntentLauncher.startActivityAsync('android.intent.action.INSTALL_PACKAGE', {
      data: uri,
      type: 'application/vnd.android.package-archive',
      flags: 1,
    });
    return true;
  } catch {
    return false;
  }
}

export async function openUnknownSourcesSettings(): Promise<boolean> {
  if (Platform.OS !== 'android') return false;
  try {
    await IntentLauncher.startActivityAsync('android.settings.MANAGE_UNKNOWN_APP_SOURCES', {
      data: 'package:com.david.wps5mobile',
    });
    return true;
  } catch {
    return false;
  }
}
