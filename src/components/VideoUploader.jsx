"use client";
import React from "react";

const VideoUploader = ({ setProcessedVideo, setLoading }) => {
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("video", file);

    const res = await fetch("/api/process", { method: "POST", body: formData });
    const data = await res.json();

    if (data.success) setProcessedVideo(data.url);
    setLoading(false);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg flex flex-col items-center gap-3 border border-white/20">
      <input
        type="file"
        accept="video/*"
        onChange={handleUpload}
        className="file:cursor-pointer text-sm"
      />
      <p className="opacity-80 text-xs">Upload a video to auto-enhance 🎞️</p>
    </div>
  );
};

export default VideoUploader;
