export const CHUNK_MIN_SIZE = 5 * 1024 * 1024; // 5MB
export const MAX_PARTS = 10000;

export const calculateChunkSize = (fileSize) => {
  let chunkSize = CHUNK_MIN_SIZE;
  const numParts = Math.ceil(fileSize / chunkSize);

  if (numParts > MAX_PARTS) {
      chunkSize = Math.ceil(fileSize / MAX_PARTS);
  }

  return chunkSize;
};

export const formatSpeed = (bytesPerSecond) => {
  if (bytesPerSecond < 1024) return `${bytesPerSecond.toFixed(2)} B/s`;
  if (bytesPerSecond < 1024 * 1024) return `${(bytesPerSecond / 1024).toFixed(2)} KB/s`;
  return `${(bytesPerSecond / (1024 * 1024)).toFixed(2)} MB/s`;
};

export const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const calculateETA = (remainingBytes, speed) => {
  if (speed <= 0) return 'Unknown';
  const seconds = Math.ceil(remainingBytes / speed);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return [h, m, s]
      .filter((v, i) => v > 0 || i > 0)
      .map(v => v.toString().padStart(2, '0'))
      .join(':');
};
