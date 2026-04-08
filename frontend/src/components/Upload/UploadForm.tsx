'use client';
import { useState, useRef } from 'react';
import { useFileUpload } from '../../hooks/useFileUpload';
import { formatBytes, formatSpeed } from '../../utils/uploadHelpers';
import styles from './styles.module.css';
import { FileUp, Pause, Play, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function UploadForm() {
    const [file, setFile] = useState<File | null>(null);
    const { status, progress, speed, eta, startUpload, togglePause, isPaused, cancelUpload, uploadedBytes, startUploadTime, endUploadTime } = useFileUpload(file);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Large File Upload</h1>
                <p className={styles.subtitle}>Upload GB/TB scale files directly to S3 with resume & pause support.</p>

                <div 
                    className={`${styles.dropzone} ${file ? styles.hasFile : ''}`}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleFileChange} 
                        style={{ display: 'none' }} 
                    />
                    
                    {!file ? (
                        <div className={styles.dropzoneContent}>
                            <FileUp size={48} className={styles.icon} />
                            <p>Click or drag to upload</p>
                            <span>Maximum file size: 10TB</span>
                        </div>
                    ) : (
                        <div className={styles.fileInfo}>
                            <p className={styles.fileName}>{file.name}</p>
                            <span className={styles.fileSize}>{formatBytes(file.size)}</span>
                        </div>
                    )}
                </div>

                {file && status === 'idle' && (
                    <button className={styles.actionButton} onClick={startUpload}>
                        Start Upload
                    </button>
                )}

                {(status === 'uploading' || status === 'paused' || status === 'completed' || status === 'aborted') && (
                    <div className={styles.progressSection}>
                        <div className={styles.progressBarWrapper}>
                            <div className={styles.progressBar} style={{ width: `${progress}%` }}>
                                <div className={styles.progressGlow} />
                            </div>
                        </div>
                        
                        <div className={styles.statsRow}>
                            <span>{formatBytes(uploadedBytes)} / {file ? formatBytes(file.size) : '0 B'} ({progress}%)</span>
                            <span>{formatSpeed(speed)}</span>
                        </div>
                        <div className={styles.statsRow}>
                            <span>ETA: {eta}</span>
                            <span>{status}</span>
                        </div>
                        {startUploadTime && (
                             <div className={styles.statsRow} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
                                 <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Start: {startUploadTime.toLocaleTimeString()}</span>
                                    {endUploadTime && <span style={{ fontSize: '0.85rem', color: '#64748b' }}>End: {endUploadTime.toLocaleTimeString()}</span>}
                                    {endUploadTime && <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Time Taken: {((endUploadTime.getTime() - startUploadTime.getTime()) / 1000).toFixed(1)}s</span>}
                                 </div>
                                 <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontStyle: 'italic', marginTop: '4px' }}>*Upload speed totally depends upon your internet speed</span>
                             </div>
                        )}

                        {status !== 'completed' && status !== 'aborted' && (
                            <div className={styles.controls}>
                                <button className={styles.pauseButton} onClick={togglePause}>
                                    {isPaused ? <Play size={20} /> : <Pause size={20} />}
                                    {isPaused ? 'Resume' : 'Pause'}
                                </button>
                                <button className={styles.pauseButton} onClick={cancelUpload} style={{ background: '#fef2f2', color: '#ef4444', borderColor: '#fecaca' }}>
                                    Cancel
                                </button>
                            </div>
                        )}

                        {status === 'completed' && (
                            <div className={styles.successMessage}>
                                <CheckCircle size={20} />
                                <span>Upload Completed Successfully!</span>
                            </div>
                        )}

                        {status === 'aborted' && (
                            <div className={styles.errorMessage}>
                                <AlertCircle size={20} />
                                <span>Upload Canceled!</span>
                            </div>
                        )}
                    </div>
                )}

                {status === 'error' && (
                    <div className={styles.errorMessage}>
                        <AlertCircle size={20} />
                        <span>Upload failed. Check console and retry.</span>
                    </div>
                )}
            </div>
        </div>
    );
}
