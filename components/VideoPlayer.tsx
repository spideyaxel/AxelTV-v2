import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { Channel } from '../types';
import { AlertTriangle } from './Icons';

// By adding dash.js via a script tag, it becomes available on the window object.
// We declare it here to make TypeScript aware of it.
declare const dashjs: any;

interface VideoPlayerProps {
    channel: Channel;
    onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ channel, onClose }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let hls: Hls | null = null;
        let dashPlayer: any | null = null;
        const videoElement = videoRef.current;
        
        if (!videoElement) return;

        // Reset state for the new channel
        setError(null);
        // Ensure the video element is clean before loading new source
        videoElement.src = '';

        const sourceUrl = channel.url.toLowerCase();
        const isHls = sourceUrl.includes('.m3u8');
        const isDash = sourceUrl.includes('.mpd');

        if (isHls) {
            if (Hls.isSupported()) {
                hls = new Hls();
                hls.loadSource(channel.url);
                hls.attachMedia(videoElement);
                hls.on(Hls.Events.MANIFEST_PARSED, () => {
                    videoElement.play().catch(error => console.error("Autoplay was prevented:", error));
                });
                hls.on(Hls.Events.ERROR, (event, data) => {
                    if (data.fatal) {
                        setError(`A fatal playback error occurred. The stream might be offline or unavailable. Please try another channel.`);
                        console.error('HLS.js fatal error:', data);
                    }
                });
            } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
                // Fallback for Safari/iOS
                videoElement.src = channel.url;
                videoElement.addEventListener('loadedmetadata', () => {
                    videoElement.play().catch(error => console.error("Autoplay was prevented:", error));
                });
                videoElement.addEventListener('error', () => {
                     setError(`A playback error occurred. The stream may be offline or unavailable in your browser.`);
                });
            } else {
                 setError('HLS playback is not supported in this browser.');
            }
        } else if (isDash) {
            try {
                dashPlayer = dashjs.MediaPlayer().create();
                dashPlayer.initialize(videoElement, channel.url, true);
                dashPlayer.on(dashjs.MediaPlayer.events.ERROR, (e: any) => {
                     if (e.error && e.error.message) {
                        setError(`DASH Error: ${e.error.message}. The stream might be offline or unavailable.`);
                    } else {
                        setError(`A fatal playback error occurred with the DASH stream. The stream might be offline or unavailable.`);
                    }
                    console.error('Dash.js error:', e);
                });
            } catch (e) {
                console.error("Failed to initialize Dash.js player", e);
                setError("Could not load the DASH video player. It might not be loaded correctly.");
            }
        } else {
            setError(`Unsupported stream format. AxelTV supports HLS (.m3u8) and DASH (.mpd) streams. This channel uses a different format.`);
        }

        // Cleanup function to destroy player instances
        return () => {
            if (hls) {
                hls.destroy();
            }
            if (dashPlayer) {
                dashPlayer.reset();
            }
        };
    }, [channel.url]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            <header className="flex items-center justify-between p-4 bg-gray-900/80 shadow-md">
                 <div className="flex items-center gap-4 min-w-0">
                    <h2 className="text-xl font-bold text-white truncate" title={channel.name}>{channel.name}</h2>
                </div>
                <button
                    onClick={onClose}
                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex-shrink-0"
                >
                    &larr; Back to Channels
                </button>
            </header>
            <main className="flex-grow flex items-center justify-center p-4">
                {error ? (
                    <div className="text-center text-red-400 bg-gray-800/50 p-6 sm:p-8 rounded-lg max-w-2xl mx-auto">
                        <AlertTriangle />
                        <h3 className="text-xl sm:text-2xl font-bold mt-4 mb-2 text-white">Playback Error</h3>
                        <p className="text-gray-300">{error}</p>
                    </div>
                ) : (
                    <video
                        ref={videoRef}
                        controls
                        autoPlay
                        className="w-full max-w-6xl max-h-[calc(100vh-120px)] aspect-video bg-black"
                    />
                )}
            </main>
        </div>
    );
};

export default VideoPlayer;