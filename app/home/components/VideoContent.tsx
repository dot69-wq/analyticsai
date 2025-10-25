"use client";
import React, { useRef, useState } from "react";
import { Box, IconButton, Slider, Typography } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import PauseIcon from "@mui/icons-material/Pause";

interface VideoPlayerProps {
    src: string;
    width?: string | number;
    height?: string | number;
}

const VideoPlayerContent: React.FC<VideoPlayerProps> = ({
    src,
    width = "100%",
    height = 360,
}) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (playing) {
            videoRef.current.pause();
        } else {
            videoRef.current.play();
        }
        setPlaying(!playing);
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
        }
    };

    const handleSeek = (_: Event, newValue: number | number[]) => {
        if (videoRef.current) {
            const time = ((newValue as number) / 100) * videoRef.current.duration;
            videoRef.current.currentTime = time;
        }
    };

    const formatTime = (time: number) => {
        if (!time) return "00:00";
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    };

    return (
        <Box
            sx={{
                position: "relative",
                backgroundColor: "#111",
                borderRadius: '20px',
                overflow: "hidden",
                width,
                height,
            }}
        >
            {/* Video Element */}
            <video
                ref={videoRef}
                src={src}
                width="100%"
                height="100%"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
                style={{ objectFit: "cover" }}
            />

            {/* Center Play/Pause Button */}
            <IconButton
                onClick={togglePlay}
                sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    bgcolor: "#00ADED",
                    "&:hover": { bgcolor: "rgba(0,0,0,0.8)" },
                    color: "white",
                    p:2.5
                }}
            >
                {playing ? <PauseIcon fontSize="large" /> : <PlayArrowIcon fontSize="large" />}
            </IconButton>

            {/* Controls */}
            <Box
                sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    width: "100%",
                    bgcolor: "rgba(0,0,0,0.6)",
                    px: 2,
                    py: 1,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                }}
            >
                <Typography variant="body2" color="white">
                    {formatTime(videoRef.current?.currentTime || 0)}
                </Typography>

                <Slider
                    value={progress}
                    onChange={handleSeek}
                    sx={{
                        color: "#00bfff",
                        flex: 1,
                        "& .MuiSlider-thumb": { display: "none" }, // hide thumb
                    }}
                />

                <Typography variant="body2" color="white">
                    {formatTime(duration)}
                </Typography>
            </Box>
        </Box>
    );
};

export default VideoPlayerContent;
