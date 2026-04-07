import { openDB } from 'idb';

const DB_NAME = 'large-file-upload-db';
const STORE_NAME = 'uploads';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    },
  });
};

export const saveUploadState = async (state) => {
  const db = await initDB();
  await db.put(STORE_NAME, { id: 'current-upload', ...state });
};

export const getUploadState = async () => {
  const db = await initDB();
  return db.get(STORE_NAME, 'current-upload');
};

export const clearUploadState = async () => {
  const db = await initDB();
  await db.delete(STORE_NAME, 'current-upload');
};
