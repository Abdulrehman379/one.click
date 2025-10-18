"use client";
import React from "react";

const VideoPreview = ({ videoUrl }) => (
  <div className="mt-8 bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg text-center">
    <h2 className="text-xl font-semibold mb-3">Enhanced Video</h2>
    <video
      src={videoUrl}
      controls
      className="w-full max-w-lg rounded-xl shadow-xl border border-white/20"
    />
  </div>
);

export default VideoPreview;
