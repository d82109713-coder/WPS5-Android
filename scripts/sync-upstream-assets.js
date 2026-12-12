// Fetch the original WPS5 binary assets at install/build time.
 // CI can provide a complete checkout of the pinned upstream assets without
 // relying on GitHub's rate-limited recursive tree API.
const fs = require('node:fs/promises');
const path = require('node:path');

const OWNER = 'angelvc25';
const REPO = 'WPS5';
const BRANCH = '203074bd43e1b153c9c22ff0b1a89d8a1b1d0e3c';
const ROOT = path.resolve(__dirname, '..');
const API = `https://api.github.com/repos/${OWNER}/${REPO}/git/trees/${BRANCH}?recursive=1`;
const RAW = `https://raw.githubusercontent.com/${OWNER}/${REPO}/${BRANCH}/`;

async function fetchWithRetry(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'WPS5-Android-asset-sync' } });
      if (response.ok) return response;
      if (response.status < 500 && response.status !== 429) throw new Error(`HTTP ${response.status} for ${url}`);
      lastError = new Error(`HTTP ${response.status} for ${url}`);
    } catch (error) { lastError = error; }
    await new Promise((resolve) => setTimeout(resolve, attempt * 1200));
  }
  throw lastError || new Error(`Unable to fetch ${url}`);
}

async function fetchJson(url) {
  const response = await fetchWithRetry(url);
  return response.json();
}

async function countFiles(directory) {
  let count = 0;
  async function walk(current) {
    let entries;
    try { entries = await fs.readdir(current, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.isFile()) count++;
    }
  }
  await walk(directory);
  return count;
}

async function downloadOne(entry) {
  const relative = entry.path;
  const destination = path.join(ROOT, 'upstream', relative);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  try {
    const stat = await fs.stat(destination);
    if (stat.size === entry.size && stat.size > 0) return 'cached';
  } catch {}
  const url = RAW + relative.split('/').map(encodeURIComponent).join('/');
  const response = await fetchWithRetry(url);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length !== entry.size) throw new Error(`Size mismatch for ${relative}: expected ${entry.size}, got ${buffer.length}`);
  await fs.writeFile(destination, buffer);
  return 'downloaded';
}

async function main() {
  const assetDir = path.join(ROOT, 'upstream/frontend/assets');
  const marker = path.join(assetDir, '.upstream-checkout-complete');
  try {
    await fs.access(marker);
    const count = await countFiles(assetDir);
    if (count > 1) {
      console.log(`[WPS5 assets] Using ${count - 1} files from the pinned upstream checkout.`);
      return;
    }
  } catch {}

  console.log('[WPS5 assets] Reading upstream asset manifest…');
  const tree = await fetchJson(API);
  if (tree.truncated) throw new Error('GitHub asset tree was truncated; refusing an incomplete asset sync.');
  const entries = tree.tree.filter((entry) => entry.type === 'blob' && entry.path.startsWith('frontend/assets/'));
  if (!entries.length) throw new Error('No upstream frontend assets were found.');
  let downloaded = 0;
  let cached = 0;
  let cursor = 0;
  const workers = Array.from({ length: 6 }, async () => {
    while (cursor < entries.length) {
      const entry = entries[cursor++];
      const status = await downloadOne(entry);
      if (status === 'downloaded') downloaded++;
      else cached++;
    }
  });
  await Promise.all(workers);
  console.log(`[WPS5 assets] Ready: ${entries.length} files (${downloaded} downloaded, ${cached} cached).`);
}

main().catch((error) => {
  console.error('[WPS5 assets] Synchronization failed:', error);
  process.exitCode = 1;
});
