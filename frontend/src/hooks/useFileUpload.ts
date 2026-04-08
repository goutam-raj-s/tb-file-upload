import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import api from '../utils/axiosConfig';
import { saveUploadState, getUploadState, clearUploadState } from '../utils/idb';
import { calculateChunkSize, calculateETA } from '../utils/uploadHelpers';

// API_BASE_URL moved to axiosConfig, but keeping routes

export const useFileUpload = (file: File | null) => {
    const [status, setStatus] = useState('idle');
    const [progress, setProgress] = useState(0);
    const [speed, setSpeed] = useState(0);
    const [eta, setEta] = useState('00:00');
    const [uploadId, setUploadId] = useState<string | null>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [uploadedBytes, setUploadedBytes] = useState(0);
    const [startUploadTime, setStartUploadTime] = useState<Date | null>(null);
    const [endUploadTime, setEndUploadTime] = useState<Date | null>(null);

    const abortControllerRef = useRef<AbortController | null>(null);
    const uploadedPartsRef = useRef<Set<number>>(new Set());
    const etagsRef = useRef<{ [key: number]: string }>({});
    const startTimeRef = useRef<number>(0);
    const bytesUploadedRef = useRef<number>(0);

    const CONCURRENCY_LIMIT = 5;

    const initiateNewUpload = async () => {
        if (!file) return;
        const chunkSize = calculateChunkSize(file.size);
        const { data } = await api.post(`/upload/initiate-upload`, {
            fileName: file.name,
            fileSize: file.size,
            chunkSize,
            contentType: file.type || 'application/octet-stream',
        });
        
        await saveUploadState({ 
            uploadId: data.uploadId, 
            fileName: file.name, 
            fileSize: file.size,
            chunkSize,
            totalParts: data.totalParts 
        });

        setUploadId(data.uploadId);
        return { ...data, chunkSize };
    };

    const uploadInParallel = async (uploadInfo: any) => {
        if (!file) return;
        const { uploadId, totalParts, chunkSize } = uploadInfo;
        const pendingParts = [];
        for (let i = 1; i <= totalParts; i++) {
            if (!uploadedPartsRef.current.has(i)) pendingParts.push(i);
        }

        startTimeRef.current = Date.now();
        bytesUploadedRef.current = uploadedPartsRef.current.size * chunkSize;

        const queue = [...pendingParts];
        const workers = [];

        for (let i = 0; i < Math.min(CONCURRENCY_LIMIT, queue.length); i++) {
            workers.push(worker(queue, uploadId, chunkSize));
        }

        await Promise.all(workers);
    };

    const worker = async (queue: number[], uploadId: string, chunkSize: number) => {
        while (queue.length > 0 && !isPaused && status !== 'error') {
            const partNumber = queue.shift();
            if (!partNumber) break;

            try {
                await uploadPart(partNumber, uploadId, chunkSize);
            } catch (error) {
                if (axios.isCancel(error)) break;
                // Simple retry
                queue.push(partNumber);
                console.error(`Part ${partNumber} failed, retrying...`, error);
                await new Promise(r => setTimeout(r, 1000));
            }
        }
    };

    const uploadPart = async (partNumber: number, currentUploadId: string, chunkSize: number) => {
        if (!file) return;
        const start = (partNumber - 1) * chunkSize;
        const end = Math.min(start + chunkSize, file.size);
        const chunk = file.slice(start, end);

        // Batch pre-signed URLs could be more efficient, but here we do single for simplicity
        const { data } = await api.post(`/upload/get-upload-urls`, {
            uploadId: currentUploadId,
            partNumbers: [partNumber],
        });

        const { url } = data.urls[0];

        const response = await axios.put(url, chunk, {
            headers: { 'Content-Type': 'application/octet-stream' },
            onUploadProgress: (progressEvent) => {
                // Tracking within part is optional for granular speed, but overall we do part-based
            }
        });

        const etag = response.headers.etag.replace(/"/g, '');
        etagsRef.current[partNumber] = etag;
        
        await api.post(`/upload/upload-progress`, {
            uploadId: currentUploadId,
            partNumber,
            etag,
        });

        uploadedPartsRef.current.add(partNumber);
        
        // Update stats
        const currentBytes = uploadedPartsRef.current.size * chunkSize;
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        const currentSpeed = currentBytes / elapsed;
        
        setSpeed(currentSpeed);
        setUploadedBytes(currentBytes);
        setProgress(Math.round((uploadedPartsRef.current.size / Math.ceil(file.size / chunkSize)) * 100));
        setEta(calculateETA(file.size - currentBytes, currentSpeed));
    };

    const startUpload = async () => {
        if (!file) return;
        setStatus('uploading');
        setIsPaused(false);
        if (!startUploadTime) setStartUploadTime(new Date());
        setEndUploadTime(null);
        try {
            let uploadInfo = await getUploadState();
            
            if (!uploadInfo || uploadInfo.fileName !== file.name || uploadInfo.fileSize !== file.size) {
                uploadInfo = await initiateNewUpload();
            } else {
                setUploadId(uploadInfo.uploadId);
                const { data } = await api.get(`/upload/upload-status`, {
                    params: { uploadId: uploadInfo.uploadId }
                });
                uploadedPartsRef.current = new Set(data.uploadedParts.map((p: any) => p.partNumber));
                setProgress(Math.round((uploadedPartsRef.current.size / uploadInfo.totalParts) * 100));
            }

            await uploadInParallel(uploadInfo);

            if (!isPaused) {
                await api.post(`/upload/complete-upload`, { uploadId: uploadInfo.uploadId });
                setStatus('completed');
                setEndUploadTime(new Date());
                await clearUploadState();
            }
        } catch (error) {
            console.error('Upload Error:', error);
            setStatus('error');
        }
    };

    const togglePause = () => {
        setIsPaused(!isPaused);
        if (isPaused) {
            startUpload();
        } else {
            setStatus('paused');
        }
    };

    const cancelUpload = async () => {
        if (!uploadId) return;
        try {
            await api.post(`/upload/abort-upload`, { uploadId });
            setStatus('aborted');
            await clearUploadState();
            setIsPaused(false);
        } catch (error) {
            console.error('Abort Error:', error);
        }
    };

    return { 
        status, 
        progress, 
        speed, 
        eta, 
        startUpload, 
        togglePause, 
        cancelUpload,
        isPaused,
        uploadedBytes,
        startUploadTime,
        endUploadTime
    };
};
