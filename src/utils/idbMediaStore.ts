const DB_NAME = 'robopy_media_db';
const STORE_NAME = 'images';
const IDB_PREFIX = 'idb://';

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Could not open IndexedDB media store.'));
  });
}

export async function saveUploadedImage(file: File): Promise<string> {
  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, id);
    tx.oncomplete = () => resolve(`${IDB_PREFIX}${id}`);
    tx.onerror = () => reject(tx.error ?? new Error('Failed to save uploaded image.'));
  });
}

export async function loadImageUrl(storedUrl: string): Promise<string> {
  if (!storedUrl.startsWith(IDB_PREFIX)) {
    return storedUrl;
  }
  const id = storedUrl.slice(IDB_PREFIX.length);
  const db = await openMediaDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => {
      const blob = req.result as Blob | undefined;
      if (!blob) {
        reject(new Error('Image not found in browser storage.'));
        return;
      }
      resolve(URL.createObjectURL(blob));
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load image from IndexedDB.'));
  });
}

export async function deleteUploadedImage(storedUrl: string): Promise<void> {
  if (!storedUrl.startsWith(IDB_PREFIX)) return;
  const id = storedUrl.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
  } catch {
    // Ignore cleanup errors
  }
}

export function isIdbUrl(url: string): boolean {
  return url.startsWith(IDB_PREFIX);
}
